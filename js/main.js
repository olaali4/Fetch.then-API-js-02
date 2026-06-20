
fetch ("https://dummyjson.com/products")
.then (function (result){

    return result.json();
})

.then (function(mohmed){
     var ali = mohmed.products;
            var myText ="";
        for(var i=0;i<ali.length;i++){
                                var cartoona = `
                                <div class="col-md-4 text-center mb-5">
                                <img src="${ali[i].images[0]}" class='w-100' style= height:350px>
                                <h5>${ali[i].title}</h5>
                                <h6>${ali[i].category}</h6>
                                <h6>Rating${ali[i].rating}</h6>
                                <h6>${ali[i].Price}</h6>
                                <h6>${ali[i].id}</h6>
                                </div>
                                `;
                                myText += cartoona; 
                }
            document.querySelector(".test").innerHTML = myText
})