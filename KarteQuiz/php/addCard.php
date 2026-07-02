<?php

require "db.php";

if(!isset($_POST["questionText"]) ||
   !isset($_POST["answerText"]) ||
   !isset($_POST["setId"]))
{
    die("Fehlende Daten");
}

$questionText = trim($_POST["questionText"]);
$answerText = trim($_POST["answerText"]);
$setId = $_POST["setId"];

if($questionText == "" || $answerText == "")
{
    die("Leere Daten");
}

$request = $conn->prepare(
    "INSERT INTO cards(question, answer, set_id)
     VALUES(?, ?, ?)"
);

$request->bind_param(
    "ssi",
    $questionText,
    $answerText,
    $setId
);

if($request->execute())
{
    echo "success";
}
else
{
    echo "error";
}

$request->close();
$conn->close();