 const hobbies={"Reading books":"indoor","Yoga":"indoor","Listining music":"indoor","kabadi":"outdoor","badminton":"outdoor"};
        const outdoorhobbie={};
        function isoutdoorHobbie(){
            let index=0;
            for(let [x,y] of Object.entries(hobbies)){   
                if(y === "outdoor"){
                    outdoorhobbie[index]=x;
                    index++;
                }
            
            }
        }
        isoutdoorHobbie();
        console.log(outdoorhobbie);
        function hoobielist(){
            for(let i in outdoorhobbie){
                document.getElementById("outdoor").innerText+=(`outdoor game:${i}: ${outdoorhobbie[i]}\n`);
            }
            document.getElementById("show").style.display=`none`;
        }

