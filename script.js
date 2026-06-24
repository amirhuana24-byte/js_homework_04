class Book{
    constructor(title, author){
        this.title = title
        this.author = author
    }

    showInfo(){
        alert(
            "Название: " + this.title +
            "Автор: " + this.author
        )
    }
}

class Library{
    constructor(){
        this.books = []
    }

    addBook(book){
        this.books.push(book)
        alert("Книга добавлена")
    }

    showBooks(){
        if(this.books.length == 0){
            alert("Список книг пуст")
        }
        else{
            for(let book of this.books){
                book.showInfo()
            }
        }
    }
}

const library = new Library()

while(true){
    let choice = prompt(
        "1 - Добавить книгу" +
        "2 - Показать книги" +
        "3 - Выход"
    )

    if(choice == "1"){
        let title = prompt("Введите название книги")
        let author = prompt("Введите автора")

        let book = new Book(title, author)

        library.addBook(book)
    }
    else if(choice == "2"){
        library.showBooks()
    }
    else if(choice == "3"){
        alert("До свидания")
        break
    }
    else{
        alert("Неверный ввод")
    }
}