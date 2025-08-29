
function anm(){
    ptn = document.getElementById('ptn');

    ptn.style.transform = 'scale(0.5)';
    setTimeout(() => ptn.style.transform = 'scale(1.0)', 100);
}

function show(){
    icon1 = document.getElementById('icon1');
    icon2 = document.getElementById('icon2');
    icon3 = document.getElementById('icon3');
    card = document.getElementById('card');

    if(icon1.style.display === 'none'){
        icon1.style.display = 'inline';
        icon2.style.display = 'inline';
        icon3.style.display = 'inline';
        card.style.transition = 'all 0.2s ease';
    }else{
        icon1.style.display = 'none';
        icon2.style.display = 'none';
        icon3.style.display = 'none';
        card.style.transition = 'all 0.2s ease';
    }
chang()
}

function chang(){
    ptn2 = document.getElementById('ptn2');
    ptn3 = document.getElementById('ptn3')

    if(ptn2.style.rotate === '0deg'){
        ptn2.style.rotate = '45deg';
        ptn2.style.transition = 'all 0.2s ease';
    }else{
        ptn2.style.rotate = '0deg';
        ptn2.style.transition = 'all 0.2s ease';
    }
}

function treatment(){
    inp1 = document.getElementById('inp1').value;
    treat1 = document.getElementById('treet1');
    treat2 = document.getElementById('treet2');
    treat3 = document.getElementById('treet3');
    treat4 = document.getElementById('treet4');
    treat5 = document.getElementById('treet5');
    treat6 = document.getElementById('treet6');

    if (inp1 <= 40){
        treat1.style.display = 'block' ;
        treat2.style.display = 'none' ;
        treat3.style.display = 'none' ;
        treat4.style.display = 'none' ;
        treat5.style.display = 'none' ;
        treat6.style.display = 'none' ;
    }else if (inp1 > 40 && inp1 <= 59){
        treat1.style.display = 'none' ;
        treat2.style.display = 'block' ;
        treat3.style.display = 'none' ;
        treat4.style.display = 'none' ;
        treat5.style.display = 'none' ;
        treat6.style.display = 'none' ;
    }else if (inp1 >= 60 && inp1 <= 100){
        treat1.style.display = 'none' ;
        treat2.style.display = 'none' ;
        treat3.style.display = 'block' ;
        treat4.style.display = 'none' ;
        treat5.style.display = 'none' ;
        treat6.style.display = 'none' ;
    }else if (inp1 >= 101 && inp1 <= 120){
        treat1.style.display = 'none' ;
        treat2.style.display = 'none' ;
        treat3.style.display = 'none' ;
        treat4.style.display = 'block' ;
        treat5.style.display = 'none' ;
        treat6.style.display = 'none' ;
    }else if (inp1 >= 121 && inp1 <= 160){
        treat1.style.display = 'none' ;
        treat2.style.display = 'none' ;
        treat3.style.display = 'none' ;
        treat4.style.display = 'none' ;
        treat5.style.display = 'block' ;
        treat6.style.display = 'none' ;
    }else if (inp1 > 160){
        treat1.style.display = 'none' ;
        treat2.style.display = 'none' ;
        treat3.style.display = 'none' ;
        treat4.style.display = 'none' ;
        treat5.style.display = 'none' ;
        treat6.style.display = 'block' ;
    }else{
        console.log('error');
    }
    treatment2()
}

function treatment2(){
    inp1 = document.getElementById('inp1').value;

    if (inp1 === ""){
        treat1.style.display = 'none' ;
        treat2.style.display = 'none' ;
        treat3.style.display = 'none' ;
        treat4.style.display = 'none' ;
        treat5.style.display = 'none' ;
        treat6.style.display = 'none' ;

        Swal.fire({
            title: "error...",
            text: "Enter heart rate!",
            icon: "error"
        });
    }
}