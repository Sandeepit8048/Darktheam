import React from 'react'

function Home() {
     function darktheme(){
        const mybtn = document.getElementById('btn');
         mybtn.addEventListener('click', function(event){
        //   console.log("click me");
            document.body.style.backgroundColor = "black";
         })
     }
     function lighttheme(){
        const themabtn = document.getElementById('theambtn');
         themabtn.addEventListener('click', function(event){
        //   console.log("click me");
            document.body.style.backgroundColor = "white";
         })
     }
     function pinktheme(){
        const pinkbtn = document.getElementById('pinkbtn');
            pinkbtn.addEventListener('click', function(event){
              document.body.style.backgroundColor = "pink";
            });
        }
  return (
    <div>
        <h3>Home Pages</h3>
        <div style={{display:"flex",gap:"10px"}}>
              <div id='btn' ><button onClick={darktheme}>Dark</button></div>
              <div id='pinkbtn'><button onClick={pinktheme}>19.31min is Pink</button></div>
              <div id='theambtn'><button onClick={lighttheme}>Theam</button> </div>


        </div>

         
    </div>
     
  )
}

export default Home