<?php 

$host = "localhost";
$user="root";
$password="root";
$database="karteikarten";

$conn= new mysqli($host,$user,$password,$database);

if($conn ->connect_error)
    {
        die("verbindung fehlgeschlagen: " . $conn->connect_error);
    }