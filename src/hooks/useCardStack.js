import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import usePrefersReducedMotion from '@hooks/usePrefersReducedMotion';

const STEP = 14;                              // how far each tucked card peeks out below the one above
const EASE = 'cubic-bezier(.45,0,.35,1)';     // eases the whole run in and out

/*
Measures the cards' natural layout and describes the collapsed stack.
Cards are grouped into columns by their left edge; within a column, row 0 stays put and every
other card tucks under it, bottom edges peeking out STEP px apart. Transforms don't change
offsetTop, so this always measures where the cards would sit when expanded.
*/
function measure(list) {
    const items = Array.from(list.children);
    const columns = new Map();
    const info = items.map((el) => {
        if (!columns.has(el.offsetLeft)) columns.set(el.offsetLeft, []);
        const column = columns.get(el.offsetLeft);
        const card = { top: el.offsetTop, height: el.offsetHeight, row: column.length, column };
        column.push(card);
        return card;
    });

    // Where a card sits when every row from `level` down is folded under row `level`.
    const offsetAt = (card, level) => {
        if (level >= card.row) return 0;
        const anchor = card.column[level];
        return anchor.top + (anchor.height - card.height) + (card.row - level) * STEP - card.top;
    };
    const heightAt = (level) => Math.max(...info.map((c) => c.top + offsetAt(c, level) + c.height));
    const levels = Math.max(...[...columns.values()].map((c) => c.length));

    return {
        items,
        info,
        levels,
        offsetAt,
        heightAt,
        stacked: () => ({
            offsets: info.map((c) => offsetAt(c, 0)),
            rows: info.map((c) => c.row),
            height: heightAt(0)
        })
    };
}

const same = (a, b) =>
    a && b && a.height === b.height && a.offsets.length === b.offsets.length &&
    a.offsets.every((v, i) => v === b.offsets[i]);

/*
Collapses a list of cards into a stack and unfolds it row by row.
Every card animates on one shared clock: at level k, all cards below row k travel together,
so a lower card can never get ahead of the card above it, at any width. The clipping wrapper's
height animates on the same keyframes, so the content below follows the stack exactly.
*/
export default function useCardStack() {
    const listRef = useRef(null);
    const [stack, setStack] = useState(null);       // null when expanded, else { offsets, height }
    const stackRef = useRef(stack);
    const pending = useRef(null);
    const reducedMotion = usePrefersReducedMotion();

    stackRef.current = stack;

    const toggle = useCallback(() => {
        const list = listRef.current;
        if (!list || !list.children.length) return;
        const layout = measure(list);
        const collapsing = !stackRef.current;
        pending.current = { layout, collapsing };
        setStack(collapsing ? layout.stacked() : null);
    }, []);

    // Play the unfold/fold once React has applied the new end state.
    useLayoutEffect(() => {
        const run = pending.current;
        pending.current = null;
        if (!run || reducedMotion) return;

        const { layout, collapsing } = run;
        const steps = Math.max(1, layout.levels - 1);
        const duration = Math.min(1100, 280 + 160 * steps);
        const levels = Array.from({ length: steps + 1 }, (_, k) => k);

        // Keyframes at each level, linear between them; folding plays the same path backwards.
        const frames = (values) => {
            const kf = values.map((v, k) => ({ ...v, offset: k / steps, easing: 'linear' }));
            return collapsing ? kf.reverse().map((f) => ({ ...f, offset: 1 - f.offset })) : kf;
        };

        layout.items.forEach((el, i) => {
            const card = layout.info[i];
            if (!card.row) return;
            el.animate(frames(levels.map((k) => ({ translate: `0 ${layout.offsetAt(card, k)}px` }))), { duration, easing: EASE });
        });
        listRef.current?.parentElement?.animate(
            frames(levels.map((k) => ({ height: `${layout.heightAt(k)}px` }))),
            { duration, easing: EASE }
        );
    }, [stack, reducedMotion]);

    // While collapsed, re-stack whenever a card changes size (resizes, text reflow, fonts loading in).
    const collapsed = stack !== null;
    useEffect(() => {
        const list = listRef.current;
        if (!collapsed || !list) return undefined;

        let frame = 0;
        const restack = () => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                const next = measure(list).stacked();
                if (!same(next, stackRef.current)) setStack(next);
            });
        };

        const observer = new ResizeObserver(restack);
        Array.from(list.children).forEach((el) => observer.observe(el));
        window.addEventListener('resize', restack);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', restack);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [collapsed]);

    // Only the top card of each column is interactive while collapsed: the tucked cards underneath
    // ignore the pointer (via CSS) and are made inert, so keyboard focus skips them too.
    useEffect(() => {
        const list = listRef.current;
        if (!list) return;
        Array.from(list.children).forEach((el, i) => {
            el.inert = Boolean(stack && stack.rows[i] > 0);
        });
    }, [stack]);

    return {
        listRef,
        collapsed,
        toggle,
        offsets: stack?.offsets ?? [],
        tucked: stack ? stack.rows.map((row) => row > 0) : [],
        height: stack?.height ?? null
    };
}
