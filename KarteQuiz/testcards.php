<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <title>Test Add Card</title>
</head>
<body>

<form action="php/addCard.php" method="POST">

    <label>Question :</label>
    <input type="text" name="questionText">
    <br><br>

    <label>Antwort :</label>
    <input type="text" name="answerText">
    <br><br>

    <label>Set ID :</label>
    <input type="number" name="setId">
    <br><br>

    <button type="submit">
        Karte speichern
    </button>

</form>

</body>
</html>