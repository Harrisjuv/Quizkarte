<?php

require "db.php";

if(!isset($_POST["setId"]))
    {
        die("Keine Set_ID erhalten");
    }

    $setId =$_POST["setId"];

$request=$conn->prepare("SELECT * FROM cards WHERE set_id=?");

$request->bind_param("i",$setId);


$request->execute();

$result = $request->get_result();

$cards=[];

while ($row =$result->fetch_assoc())
    {
         $cards[] = [
        "id" => $row["id"],
        "question" => $row["question"],
        "answer" => $row["answer"],
        "set_id" => $row["set_id"]
    ];
    }

   header("Content-Type: application/json");

echo json_encode($cards);
    $request->close();
    $conn->close();
