// В dev картинки лежат в /assets/img, а в сборке Django раздаёт их из /static/assets/img
export const img = (name: string) => `${import.meta.env.DEV ? '' : '/static'}/assets/img/${name}`;
