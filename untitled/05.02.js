function Book(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;
}
function Movie(title, director, duration) {
    this.title = title;
    this.director = director;
    this.duration = duration;
}
function Song(title, artist, duration) {
    this.title = title;
    this.artist = artist;
    this.duration = duration;
}
function identifyMedia(item) {
    if (item.constructor === Book) {
        return `Książka: "${item.title}" autorstwa ${item.author}, ${item.pages} stron`;
    }

    if (item.constructor === Movie) {
        return `Film: "${item.title}" reżyseria ${item.director}, czas trwania ${item.duration} min`;
    }

    if (item.constructor === Song) {
        return `Piosenka: "${item.title}" wykonawca ${item.artist}, czas trwania ${item.duration} min`;
    }
    return "Nieznany typ mediów";
}
const book1 = new Book("Wiedźmin: Ostatnie życzenie", "Andrzej Sapkowski", 288);
const movie1 = new Movie("Incepcja", "Christopher Nolan", 148);
const song1 = new Song("Thunderstruck", "AC/DC", 5);
const obj = { title: "Coś", value: 123 };
console.log(identifyMedia(book1));
console.log(identifyMedia(movie1));
console.log(identifyMedia(song1));
console.log(identifyMedia(obj));
