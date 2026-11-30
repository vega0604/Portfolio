
/*
typedef PROFILE = {
    name: str,
    initials: [str, str],
    label: str,
    intro: str,
    email: str,
    links: { label: str, href: str, icon: 'linkedin' | 'github' }[]
}
*/

export const PROFILE = Object.freeze({
    name: 'Sebastian Vega',
    initials: ['S', 'V'],
    label: 'TF2 Enthusiast',
    intro: 'Full Stack Software Engineer, and I like cards too.',
    email: 'sebastianvega.work@gmail.com',
    links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sebastian-vega-orozco/', icon: 'linkedin' },
        { label: 'GitHub', href: 'https://github.com/vega0604', icon: 'github' }
    ]
});
