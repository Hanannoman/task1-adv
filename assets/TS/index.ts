  
/*Class Book */
class Book{
    #title:string;
    #author:string;
    #category:string;
    #isAvailable:boolean;

    constructor(title:string , author:string,categor:string,isAvailable:boolean ){
        this.#title=title;   
        this.#author=author;
        this.#category=categor;
         this.#isAvailable=isAvailable;
      }

         getTitle():string{
            return this.#title;
        }
         getAuthor():string{
            return this.#author;
         }
        getCategory():string{
            return this.#category;
        }
        getIsAvailable():boolean{
            return this.#isAvailable; 
        } 
        
       toggleAvailability():void{
        
        this.#isAvailable=!this.#isAvailable;
        
       }
      displayInfo():string{
         return `The Title Of The Book is : ${this.#title} , Its Author : ${this.#author} , And Its Category is : ${this.#category} and  ${this.#isAvailable?'Its Available In The Library':'It is Not Available In The Library'} `
        }
      
}

type Code= number|string

/*extends
class Reference */

class ReferenceBook extends Book
{
    
#locationCode:Code;

constructor(title:string, author:string,category:string,isAvailable:boolean,locationCode:Code)
{
    super( title, author,category,isAvailable);
     this.#locationCode=locationCode;
}

  displayInfo():string{
            return `${super.displayInfo()} and the locationCode is ${this.#locationCode} `
        }
        
}


/* Class Library */
   class Library{
     #booksStore:Array<Book>=[];

     addBook(newBook:Book):void
     {
     this.#booksStore.push(newBook);
     }

    removeBook(tit:string):void
    {
     this.#booksStore=this.#booksStore.filter(book=>book.getTitle()!==tit);
    }

    searchBook(item:string):Array<Book>
    {
     let result=this.#booksStore.filter(book=>book.getTitle().includes(item)||book.getAuthor().includes(item));
        return result;
    }

    filterByCategory(item:string):Array<Book>
    {
        if(item==='All')
            {
            return this.#booksStore;
         }
        else
            {
        let result= this.#booksStore.filter(book=>book.getCategory()===item);
        return result;
          }
    
    }
 
     getAllBooks():Array<Book>
     {
        return this.#booksStore;
    }

    toggleAvailability( title:string):void
    {
       const item= this.#booksStore.find(book=>
            book.getTitle()===title
        );
        if(item){
            item.toggleAvailability();
        }

     
        
    }
}



//اخذنا غرض من المكتبة واغراض من صفوف الكتب الاب والابن وقمنا باضافتهم للمكتبة

const library= new Library();

const book= new Book('Programming Basic ','ali','Software',true);
const book1= new ReferenceBook('typescript basic','mohammad','Sports',true,"ROOF 10");

library.addBook(book);
library.addBook(book1);
//  جلب العناصر من خلال المعرف ID
// نضع !,AS html... للتاكد ان القيمة ليست null
const bookStore=document.getElementById('books')!;
const seachBooks=document.getElementById('search') as HTMLInputElement;
const selectCategory=document.getElementById('selectCategory') as HTMLSelectElement;
const change=document.getElementById('changeStatus')!;
const add=document.getElementById('add')!;
const locationCode=document.getElementById('location') as HTMLInputElement;

const categories=(document.getElementById('Category') as HTMLSelectElement).value;
const type=document.getElementById('type') as HTMLSelectElement;


// دالة عرض الكتب
function display(books:Array<Book>=[]):void
{
    bookStore.innerHTML='';

    books.forEach(bok=>{
          const card= document.createElement('div');
          card.classList.add('cards')
          
         card.innerHTML=`
           <div>
            <h2> Title:${bok.getTitle()}</h2>
              <p> Author : ${bok.getAuthor()}</p>
                <p> Category : ${bok.getCategory()}</p>
                 <p>Availability :${bok.getIsAvailable()}</p>
                  <p>${bok.displayInfo()}</p>
        <button id = 'changeStatus' onclick="changes('${bok.getTitle()}')">Change Status</button>
        <button id ="delet" onclick="deletBook('${bok.getTitle()}')">Delete </button>
        </div>
   `
//   نضيف العناصر لداخل html
    bookStore.appendChild(card);
    });
   
}
// استدعاء الدالة كي تظهر العناصر
display(library.getAllBooks());

// دالة البحث
function search():void
{
 display(library.searchBook(seachBooks.value));
 }

//  دالة الفلترة
function filtering():void
{
 display(library.filterByCategory(selectCategory.value));   
}
// دالة تغيرر حالة الزر عند النقر عليه من متاح لغير متاح

function changes(title:string):void
{
    library.toggleAvailability(title);
    display(library.getAllBooks());
}
// دالة لحذف الكتاب عند النقر على زر الحذف
function deletBook(title:string):void
{
 library.removeBook(title);
    display(library.getAllBooks());
}
// دالة اضافة كتاب من قبل المستخدم عند النقر على زر الاضافة

 function AddBook():void
  {
     const title=(document.getElementById('Title') as HTMLInputElement).value;
const authorName=(document.getElementById('Author')as HTMLInputElement).value;
    const locationCode=(document.getElementById('location') as HTMLInputElement).value;
    const newBook1= new Book(title,authorName,categories,true);
    const referenceBook=new ReferenceBook( title,authorName,categories,true,locationCode);
    if(type.value=='Reference')
        {
       library.addBook(referenceBook);
     } 
    else
     {
     library.addBook(newBook1);
    }
    display(library.getAllBooks());

}
// اختيار النمط وعرض او اخفاء الحقل بناء على النمط
function selectType():void{
    const type=document.getElementById('type') as HTMLSelectElement;
const locationCode=document.getElementById('location') as HTMLInputElement;
    if(type.value=='Reference'){
        locationCode.style.display='block';
    }
    else{
        locationCode.style.display='none';

    }
}



