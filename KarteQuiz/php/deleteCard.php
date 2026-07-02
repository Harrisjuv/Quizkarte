<?php

require "db.php";

if(!isset($_POST["id"]))
{
    die("Keine Karten-ID erhalten.");
}

$id = $_POST["id"];

$request = $conn->prepare("DELETE FROM cards WHERE id = ?");

$request->bind_param("i", $id);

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