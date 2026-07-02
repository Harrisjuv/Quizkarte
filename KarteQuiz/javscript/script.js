//Global var

let sets= [ ]
let selectedSet= null
const newSet=document.getElementById("newSet")
let courseSelect=document.getElementById("courseSelect")
const newCard=document.getElementById("newcard")
let currentCardIndex=0
const questionElement =document.getElementById("question")
const answerElement= document.getElementById("answer")
let anzeigbutton= document.getElementById("showAnswer")
let showAnswer=false
const previousCard=document.getElementById("previousCard")
const nextCard=document.getElementById("nextCard")
const deleteCard= document.getElementById("deleteCard")
const BearbeitenCard=document.getElementById("BearbeitenCard")
const cardCounter=document.getElementById("cardCounter")
const shuffleCard=document.getElementById("shuffleCard")
const deleteSet=document.getElementById("deleteSet")

async function loadSets()
{
    let response = await fetch("php/loadSets.php")

    sets = await response.json()

    courseSelect.innerHTML = ""

    for(let i = 0; i < sets.length; i++)
    {
        let option = document.createElement("option")

        option.textContent = sets[i].name
        option.value = sets[i].id

        courseSelect.appendChild(option)
    }

     if(sets.length > 0)
    {
        courseSelect.value = sets[0].id
       await  setAuswhaelen(sets[0].id)
    }

    console.table(sets);
}

async function loadCards(setId)
{
    let response = await fetch("php/loadCards.php",
    {
        method: "POST",
        headers:
        {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "setId=" + setId
    })

    selectedSet.cards = await response.json()
}

//funktion für auswahl

async function setAuswhaelen(SetId)
{
    for(let i=0;i<sets.length;i++)
 {
    if(sets[i].id == SetId)
    {
        selectedSet=sets[i]
        await loadCards(selectedSet.id)
        console.log("The selected set is",selectedSet)
        console.table(selectedSet.cards)
        break
    }
 }
 currentCardIndex = 0;
displayCard();
}


async function saveSet(nameSet) {
    
    let response= await fetch("php/addSet.php",
        {
            method: "POST",
            headers:
            {
                "Content-Type":"application/x-www-form-urlencoded"
            },
            body: "nameSet=" + encodeURIComponent(nameSet)
        }
    )
    return await response.text()
}

async function saveCard(questionText, answerText, setId)
{
    let response = await fetch("php/addCard.php",
    {
        method: "POST",
        headers:
        {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body:
            "questionText=" + encodeURIComponent(questionText) +
            "&answerText=" + encodeURIComponent(answerText) +
            "&setId=" + setId
    });

    return await response.text()
}

//Neue Set hinzufügen


newSet.addEventListener("click",async function()
{   let nameSet=prompt("Set name")
    if(nameSet === null || nameSet.trim() ==="")
    { return}
let result = await saveSet(nameSet)
if(result!== "success")
{
    alert("Fehler beim Speichern")
    return
}

await loadSets()
    
       // damit der neue Set automatisch ausgewählt wurde 
       

       
       return 
}

)

async function deleteSetFromDB(id)
{
    let response = await fetch("php/deleteSet.php",
        {
            method:"POST",
            headers:
            {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body:"id=" +id
        }
    )

    return await response.text()
}

//Set löschen

deleteSet.addEventListener("click", async function () 
{
 if(selectedSet === null)
{
    return
}
let confirmDelete= confirm("Möchten Sie dieses Set wirklich löschen?")
if(!confirmDelete)
{return}

   let result = await deleteSetFromDB(selectedSet.id)

if(result !== "success")
{
    alert("Fehler")
    return
}

await loadSets()
currentCardIndex = 0
showAnswer = false

 if(sets.length === 0)
    {
        selectedSet = null
    }


displayCard()


}

)

//Kurs auswählen

courseSelect.addEventListener("change", async function()
{
    
 let setId=courseSelect.value 
 await setAuswhaelen(setId)
}
)

//Karte hinzufuegen

newCard.addEventListener("click",async function()
{
 if(selectedSet=== null)
    {
        alert("Bitte erstellen oder wählen Sie zuerst ein set aus")
        return
    }

    let questionText= prompt("Frage eingeben")
    if( questionText=== null || questionText.trim()=== "")
    {return }

    let answerText = prompt("antwort eingeben")
     if( answerText=== null || answerText.trim()=== "")
    {return }

    let result = await saveCard(questionText, answerText, selectedSet.id)

if(result !== "success")
{
    alert("Fehler beim Speichern")
    return
}
     await loadCards(selectedSet.id)

currentCardIndex = selectedSet.cards.length - 1

showAnswer = false

displayCard()
}
)

anzeigbutton.addEventListener("click",function()
{
 showAnswer= !showAnswer
 displayCard()
}
)

function displayCard()
{
    if(selectedSet === null)
        {
            questionElement.textContent="Bitte wählen Sie ein Set aus "
            answerElement.textContent=""
            return
        }

        if(selectedSet.cards.length === 0)
        {
 cardCounter.textContent = "Karte 0 / 0"
            questionElement.textContent="Keine karte vorhanden"
            answerElement.textContent=""
            previousCard.disabled = true
    nextCard.disabled = true
            return
        }

        //aktuelle kard nehmen
        let currentCard=selectedSet.cards[currentCardIndex]

        cardCounter.textContent =
"Karte " + (currentCardIndex + 1) + " / " + selectedSet.cards.length;
previousCard.disabled = currentCardIndex === 0
nextCard.disabled = currentCardIndex === selectedSet.cards.length - 1

        //inhalt anzeigen
if(showAnswer===false){
        questionElement.textContent = currentCard.question
    answerElement.textContent=""
    anzeigbutton.textContent="Antwort anzeigen"
    }
        else{
            questionElement.textContent=""
        answerElement.textContent=currentCard.answer
    anzeigbutton.textContent="Frage anzeigen"
    }

}

nextCard.addEventListener("click",function()
{
    if(selectedSet ===null || selectedSet.cards.length ===0)
        {
            return
        }

        if(currentCardIndex<selectedSet.cards.length-1)
        {
            currentCardIndex++
        }

        showAnswer=false
        displayCard();
}
)

previousCard.addEventListener("click",function()
{
if(selectedSet ===null || selectedSet.cards.length ===0)
        {
            return
        }

        if(currentCardIndex>0)
        {
            currentCardIndex--
        }

        showAnswer=false
        displayCard();
}
)

async function deleteCardFromDB(id)
{
    let response = await fetch("php/deleteCard.php",
    {
        method: "POST",
        headers:
        {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "id=" + id
    });

    return await response.text();
}

deleteCard.addEventListener("click",async function()
{
    if(selectedSet=== null || selectedSet.cards.length=== 0){return}

   let currentCard = selectedSet.cards[currentCardIndex];

let result = await deleteCardFromDB(currentCard.id);

await loadCards(selectedSet.id)

if(result !== "success")
{
    alert("Fehler");
    return;
}

    if(currentCardIndex>=selectedSet.cards.length)
    {
        currentCardIndex= selectedSet.cards.length-1
    }
    if(currentCardIndex<0)
        {
            currentCardIndex=0
        }
        showAnswer=false
        displayCard()
}
)

async function updateCard(id, questionText, answerText)
{
    let response = await fetch("php/updateCard.php",
    {
        method: "POST",
        headers:
        {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body:
            "id=" + id +
            "&questionText=" + encodeURIComponent(questionText) +
            "&answerText=" + encodeURIComponent(answerText)
    });

    return await response.text()
}

BearbeitenCard.addEventListener("click",async function()
{
    
if(selectedSet=== null || selectedSet.cards.length=== 0){return}
let currentCard=selectedSet.cards[currentCardIndex]

let newQuestion= prompt("Frage bearbeiten",currentCard.question)

let newAnswer= prompt("Antwort bearbeiten",currentCard.answer)

let result= await updateCard(currentCard.id,
    newQuestion,
    newAnswer
)

if(result !== "success")
{
    alert("Fehler")
    return
}

await loadCards(selectedSet.id)

showAnswer=false
displayCard()

}
)

shuffleCard.addEventListener("click",function()
{
if (selectedSet === null || selectedSet.cards.length <= 1) {
    return
}

 selectedSet.cards.sort(function () {
        return Math.random() - 0.5;
    })
//nach shufflel wieder by 0 anfangen 
    currentCardIndex = 0
    showAnswer = false

    displayCard()

}
)

loadSets();