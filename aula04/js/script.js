
/* 
for(var inicial; condição; incremento/decremento){
    set de instrruções
}
*/

/*for(i=0;i<=10;i++){
    console.log(i); // somar 1
*/

/*for(i=10;i>=0;i--){
    console.log(i); // decrescer 1
}*/

/*for(i=10;i>=0;i=i-2){ // i=1-2 == i-=2
    console.log(i); // somar 2 
}*/

/*for(i=11;i>=0;i=i-2){ 
    console.log(i); // somar 2 só valores impares 
}*/


//exibir como html
//document.writeln(i)
res = document.getElementById("result") //através de uma div
x = "";
for(i=0;i<=10;i++){ 
   //x += " " + i;   // pra das espaço entre os numeros
    //x += "\n " + i;   // pra colocar um embaixo do outro
    x += "<br>" + i;   // pra colocar um embaixo do outro por meio do br
    //res.innerText = x ; //innerText permite a inserção somente de um elemento
    res.innerHTML = x;
}

