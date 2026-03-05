

export default function filter(){
    const SearchBox=document.getElementById("search-item").value.toUpperCase();
    const Storeitems=document.getElementById("image-continer");
    const product=document.querySelectorAll(".product");
    const pname=document.getElementsByClassName("product-name");


    for(var i=0;i<pname.length;i++){
        let match=product[i].getElementsByClassName("product-name")[0];


        if(match){
            let textvalue=match.textContent || match.innerHTML


            if(textvalue.toUpperCase().indexOf(SearchBox) >-1){
                product[i].style.display ="";
            }else{
                product[i].style.display ="Not found";
            }
        }
    }

}