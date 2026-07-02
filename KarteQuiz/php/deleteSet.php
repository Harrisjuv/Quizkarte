<?php

require "db.php";

if(!isset($_POST["id"]))
    {
        die("Kein ID erhalten");
    }

    $id= trim($_POST["id"]);


        $requete= $conn->prepare("DELETE FROM sets WHERE id= ?");

        $requete->bind_param("s",$id);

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