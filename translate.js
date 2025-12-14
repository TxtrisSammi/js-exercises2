function camelize(string) {
    return string.split('-').map(
    (word, i) => i == 0 ? word : word[0].toUpperCase() + word.slice(1)
    )
    .join('');
}

console.log(camelize("background-color"));