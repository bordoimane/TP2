
  
//exercice1
const pernoms=["imane","sabrine","hiba"];

function capilalize(prenom)
{
    return prenom[0].toUpperCase()+prenom.slice(1); 
}


 
const x=function(pernoms)
{
return pernoms.map(prenom=>capilalize(prenom)); 
 }

 
 const afficher=()=>console.log(x(pernoms));
 console.log(afficher());

 //exercice 2:

const produits = [
 { nom: "Pomme", prix: 3 },
{ nom:"Banane", prix: 2 },
{ nom:"Kiwi", prix: 5 },
{ nom:"Mangue", prix: 8 }
];
 /*
function filtrerProduits(tableau,callback){
    return tableau.filter(callback);
}

const pr=filtrerProduits(produits,function(tab){
    return tab.prix<5;
});
     */
     function filtrerProduits(tableau,callback){
    return tableau.filter(callback);}
     
 function cond(produits)
 {
 return produits.prix<5;
 }     
 console.log("les produits :");
 const afficherr=()=>console.log( filtrerProduits(produits,cond));
 afficherr();


//exercice 3

const notes = [12, 8, 15, 17, 9, 14, 19];
function moyenne(notes)
{
  const total =notes.reduce(function(acc,valeur)
   {return acc+valeur;},0);

/*const s=0;
for(i of notes)
{
  s+=notes[i]
}
   console.log(s);*/
   return total/notes.length;
}
 
console.log(moyenne(notes));

const note=notes.filter(x=>x>=10);//function flecher
console.log(note);


const not=notes.filter(
function(){
  const nouveau=[];
for(item of notes)
 {  if(notes[item]>10)
      {nouveau[item]=notes[item];} 
}
return nouveau;
}
);
console.log(not);


const affiche=()=>{console.log("les notes valide:",note);
  console.log("la moyenne:",moyenne(notes));
}
affiche();