<?php

require "db.php";

$sql="SELECT * FROM sets";

$result=$conn->query($sql);

$sets=[];

while ($row =$result->fetch_assoc())
    {
        $sets[]=
        [
            "id" => $row["id"],
            "name"=>$row["name"],
            "cards" => []
        ];
    }

    header("Content-Type: application/json");

    echo json_encode($sets);