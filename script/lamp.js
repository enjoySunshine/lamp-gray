import chroma from '../index.js';

function chan(c) {
    return c._rgb
        .slice(0, 3)
        .map((v) => v.toFixed(3))
        .join(' ');
}

const half = chroma.mix('#000000', '#ffffff', 0.5, 'lrgb');
const avg = chroma.average(['#000000', '#ffffff'], 'lrgb');
const weight = chroma.average(['#000000', '#ffffff'], 'lrgb', [1, 3]);
const rg = chroma.mix('#ff0000', '#00ff00', 0.5, 'lrgb');
const plain = chroma.mix('#000000', '#ffffff', 0.5, 'rgb');
const lab = chroma.average(['#ff0000', '#0000ff'], 'lab');

console.log('half', chan(half));
console.log('avg', chan(avg));
console.log('weight', chan(weight));
console.log('rg', chan(rg));
console.log('plain', chan(plain));
console.log('lab', lab.hex());
