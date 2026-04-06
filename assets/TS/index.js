var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _Book_title, _Book_author, _Book_category, _Book_isAvailable, _ReferenceBook_locationCode, _Library_booksStore;
/*Class Book */
var Book = /** @class */ (function () {
    function Book(title, author, categor, isAvailable) {
        _Book_title.set(this, void 0);
        _Book_author.set(this, void 0);
        _Book_category.set(this, void 0);
        _Book_isAvailable.set(this, void 0);
        __classPrivateFieldSet(this, _Book_title, title, "f");
        __classPrivateFieldSet(this, _Book_author, author, "f");
        __classPrivateFieldSet(this, _Book_category, categor, "f");
        __classPrivateFieldSet(this, _Book_isAvailable, isAvailable, "f");
    }
    Book.prototype.getTitle = function () {
        return __classPrivateFieldGet(this, _Book_title, "f");
    };
    Book.prototype.getAuthor = function () {
        return __classPrivateFieldGet(this, _Book_author, "f");
    };
    Book.prototype.getCategory = function () {
        return __classPrivateFieldGet(this, _Book_category, "f");
    };
    Book.prototype.getIsAvailable = function () {
        return __classPrivateFieldGet(this, _Book_isAvailable, "f");
    };
    Book.prototype.toggleAvailability = function () {
        __classPrivateFieldSet(this, _Book_isAvailable, !__classPrivateFieldGet(this, _Book_isAvailable, "f"), "f");
    };
    Book.prototype.displayInfo = function () {
        return "The Title Of The Book is : ".concat(__classPrivateFieldGet(this, _Book_title, "f"), " , Its Author : ").concat(__classPrivateFieldGet(this, _Book_author, "f"), " , And Its Category is : ").concat(__classPrivateFieldGet(this, _Book_category, "f"), " and  ").concat(__classPrivateFieldGet(this, _Book_isAvailable, "f") ? 'Its Available In The Library' : 'It is Not Available In The Library', " ");
    };
    return Book;
}());
_Book_title = new WeakMap(), _Book_author = new WeakMap(), _Book_category = new WeakMap(), _Book_isAvailable = new WeakMap();
/*extends
class Reference */
var ReferenceBook = /** @class */ (function (_super) {
    __extends(ReferenceBook, _super);
    function ReferenceBook(title, author, category, isAvailable, locationCode) {
        var _this = _super.call(this, title, author, category, isAvailable) || this;
        _ReferenceBook_locationCode.set(_this, void 0);
        __classPrivateFieldSet(_this, _ReferenceBook_locationCode, locationCode, "f");
        return _this;
    }
    ReferenceBook.prototype.displayInfo = function () {
        return "".concat(_super.prototype.displayInfo.call(this), " and the locationCode is ").concat(__classPrivateFieldGet(this, _ReferenceBook_locationCode, "f"), " ");
    };
    return ReferenceBook;
}(Book));
_ReferenceBook_locationCode = new WeakMap();
/* Class Library */
var Library = /** @class */ (function () {
    function Library() {
        _Library_booksStore.set(this, []);
    }
    Library.prototype.addBook = function (newBook) {
        __classPrivateFieldGet(this, _Library_booksStore, "f").push(newBook);
    };
    Library.prototype.removeBook = function (tit) {
        __classPrivateFieldSet(this, _Library_booksStore, __classPrivateFieldGet(this, _Library_booksStore, "f").filter(function (book) { return book.getTitle() !== tit; }), "f");
    };
    Library.prototype.searchBook = function (item) {
        var result = __classPrivateFieldGet(this, _Library_booksStore, "f").filter(function (book) { return book.getTitle().includes(item) || book.getAuthor().includes(item); });
        return result;
    };
    Library.prototype.filterByCategory = function (item) {
        if (item === 'All') {
            return __classPrivateFieldGet(this, _Library_booksStore, "f");
        }
        else {
            var result = __classPrivateFieldGet(this, _Library_booksStore, "f").filter(function (book) { return book.getCategory() === item; });
            return result;
        }
    };
    Library.prototype.getAllBooks = function () {
        return __classPrivateFieldGet(this, _Library_booksStore, "f");
    };
    Library.prototype.toggleAvailability = function (title) {
        var item = __classPrivateFieldGet(this, _Library_booksStore, "f").find(function (book) {
            return book.getTitle() === title;
        });
        if (item) {
            item.toggleAvailability();
        }
    };
    return Library;
}());
_Library_booksStore = new WeakMap();
//اخذنا غرض من المكتبة واغراض من صفوف الكتب الاب والابن وقمنا باضافتهم للمكتبة
var library = new Library();
var book = new Book('Programming Basic ', 'ali', 'Software', true);
var book1 = new ReferenceBook('typescript basic', 'mohammad', 'Sports', true, "ROOF 10");
library.addBook(book);
library.addBook(book1);
//  جلب العناصر من خلال المعرف ID
// نضع !,AS html... للتاكد ان القيمة ليست null
var bookStore = document.getElementById('books');
var seachBooks = document.getElementById('search');
var selectCategory = document.getElementById('selectCategory');
var change = document.getElementById('changeStatus');
var add = document.getElementById('add');
var locationCode = document.getElementById('location');
var categories = document.getElementById('Category').value;
var type = document.getElementById('type');
// دالة عرض الكتب
function display(books) {
    if (books === void 0) { books = []; }
    bookStore.innerHTML = '';
    books.forEach(function (bok) {
        var card = document.createElement('div');
        card.classList.add('cards');
        card.innerHTML = "\n           <div>\n            <h2> Title:".concat(bok.getTitle(), "</h2>\n              <p> Author : ").concat(bok.getAuthor(), "</p>\n                <p> Category : ").concat(bok.getCategory(), "</p>\n                 <p>Availability :").concat(bok.getIsAvailable(), "</p>\n                  <p>").concat(bok.displayInfo(), "</p>\n        <button id = 'changeStatus' onclick=\"changes('").concat(bok.getTitle(), "')\">Change Status</button>\n        <button id =\"delet\" onclick=\"deletBook('").concat(bok.getTitle(), "')\">Delete </button>\n        </div>\n   ");
        //   نضيف العناصر لداخل html
        bookStore.appendChild(card);
    });
}
// استدعاء الدالة كي تظهر العناصر
display(library.getAllBooks());
// دالة البحث
function search() {
    display(library.searchBook(seachBooks.value));
}
//  دالة الفلترة
function filtering() {
    display(library.filterByCategory(selectCategory.value));
}
// دالة تغيرر حالة الزر عند النقر عليه من متاح لغير متاح
function changes(title) {
    library.toggleAvailability(title);
    display(library.getAllBooks());
}
// دالة لحذف الكتاب عند النقر على زر الحذف
function deletBook(title) {
    library.removeBook(title);
    display(library.getAllBooks());
}
// دالة اضافة كتاب من قبل المستخدم عند النقر على زر الاضافة
function AddBook() {
    var title = document.getElementById('Title').value;
    var authorName = document.getElementById('Author').value;
    var locationCode = document.getElementById('location').value;
    var newBook1 = new Book(title, authorName, categories, true);
    var referenceBook = new ReferenceBook(title, authorName, categories, true, locationCode);
    if (type.value == 'Reference') {
        library.addBook(referenceBook);
    }
    else {
        library.addBook(newBook1);
    }
    display(library.getAllBooks());
}
// اختيار النمط وعرض او اخفاء الحقل بناء على النمط
function selectType() {
    var type = document.getElementById('type');
    var locationCode = document.getElementById('location');
    if (type.value == 'Reference') {
        locationCode.style.display = 'block';
    }
    else {
        locationCode.style.display = 'none';
    }
}
