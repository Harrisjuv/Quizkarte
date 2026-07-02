<!DOCTYPE html>
<html lang="de">
    <head>
<meta charset="utf-8">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@500;700&display=swap" rel="stylesheet">        
<title>KarteiKarte</title>
        <link href="css/style.css" rel="stylesheet">
        <script src="javscript/script.js" defer></script>

    </head> 
    <body>
        <header>
<img src="logofn.png" alt="logosite" width="120px" height="auto" >
<h1>Easy learning</h1>
        </header>
        <main>
            <br>
            
<div class="firstblock">
        <section id="sets">

<div class="selection-title">
    
    <i class="fa-solid fa-folder-open"></i>
    <h2> Meine Sets</h2>
</div>

<div class="set-controls">
    <label for="courseSelect">
<b>Kurs Auswählen</b>
    </label>
    <select id="courseSelect">

    </select>
    <button id="newSet">
       <i class="fa-solid fa-plus"></i> Neues Set
    </button>
    <button id="deleteSet">
       <i class="fa-solid fa-trash"></i> Set löschen
    </button>
</div>
        </section>
        </div>
<br>
        <section id="cards">
            <div class="selection-title cards-header">
                <div class="title-group">
 <i class="fa-solid fa-layer-group"></i>
                <h2>Meine Karten</h2>
                </div>
               
                <div class="cardActions">
                <button id="newcard">
                    <i class="fa-solid fa-plus"></i>
                    Neue Karte
                </button>
                <button id="BearbeitenCard">
                    <i class="fa-solid fa-pencil"></i>
                    Bearbeiten
                </button>
                <button id="deleteCard">
                    <i class="fa-solid fa-trash"></i>
                    Kard löschen
                </button>
            </div>
            </div>
            <br>
            <p id="cardCounter">
    Karte 0 / 0
             </p>
            <div id="cardViewer">
                <br>

    <div class="flashcard">

        <span id="question">
           Wilkommen bei Quizkarte
        </span>

        <span id="answer">
           
        </span>

    </div>
    <br>
<div class="lowerButton">
    <button id="showAnswer">
        Antwort anzeigen
    </button>

    <button id="shuffleCard">
    <i class="fa-solid fa-shuffle"></i> Shuffle
</button>

</div>

</div>
<br>
<br>
            <div class="navigation">
                <button id="previousCard">
                    <i class="fa-solid fa-chevron-left"></i>
                </button>
                <button id="nextCard">
                    <i class="fa-solid fa-chevron-right"></i>

                </button>
            </div>

        </section>
        </main>

        <footer>
             <br>
<p>© 2026 KarteiKarte</p>

        </footer>
<div id="newSetModal">

</div>

<div id="newCardModal">

</div>
    </body>
</html>