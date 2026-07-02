<?php

require "db.php";

if(!isset($_POST["nameSet"]))
    {
        die("Kein Setname erhalten");
    }

    $nameSet= trim($_POST["nameSet"]);

    if($nameSet == "")
        {
            die("Setname ist leer");
        }

        $requete= $conn->prepare("INSERT INTO sets(name) VALUES(?)");

        $requete->bind_param("s",$nameSet);

        if($requete->execute())
            {
                echo "success";
            }
            else
                {
                    echo "error";
                }

                $requete->close();
                $conn->close();