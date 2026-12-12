var i = 0;

var imgArray = [
    "../images/s1.jpg",
    "../images/s2.png",
    "../images/s3.png",
    "../images/s4.png"
];

function ndrroImg(){
    document.getElementById('slideshow').src = imgArray[i];
    if(i < imgArray.length -1){
        i++;
    }
    else{
        i = 0;
    }
}
window.addEventListener("load", ndrroImg);