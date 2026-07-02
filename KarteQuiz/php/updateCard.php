<?php

require "db.php";

if(!isset($_POST["id"]) ||
   !isset($_POST["questionText"]) ||
   !isset($_POST["answerText"]))
{
    die("Fehlende Daten");
}

$id = $_POST["id"];
$questionText = trim($_POST["questionText"]);
$answerText = trim($_POST["answerText"]);

$request = $conn->prepare(
    "UPDATE cards
     SET question = ?, answer = ?
     WHERE id = ?"
);

$request->bind_param(
    "ssi",
    $questionText,
    $answerText,
    $id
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