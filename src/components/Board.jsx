import { useState } from "react";
import "./Board.css";

export default function Board() {

    const creatBoard = () => { // חייב שהחלק הזה יבוא קודם בהגדרות המשתנים לפני הגדרת המשתנה הקבוע של הלוח כדי שייתן ערך התחלתי מטריצת אובייקטים ריקה ולא סתם נאל אחרת לא יציג כלום
        const newBoard = []; // תזכורת כדי לעדכן מערך גם בריאקט צריך לעשות מערך עזר ולדחוף אליו אחרים ורק אז לשנות איתו את הסטייט של המקורי
        for (let i = 0; i < 3; i++) {
            const row = [];
            for (let j = 0; j < 3; j++) {
                row.push({ value: "", color: "black" }); // תזכורת הערך זה השחקן איקס או עיגול והצבע זה בשביל לצבוע בירוק את השלישייה המנצחת
            }
            newBoard.push(row);
        }
        return newBoard;
    };

    const[board,setBoard] = useState(creatBoard())
    const [currentPlayer, setCurrentPlayer] = useState("X")
    const [winner, setWinner] = useState(null) // נאל עד שיש ניצחון ואז ככה נוכל לעצור את המשחק


const drawPlayer =(rowIndex , colIndex)=>{ // המתודה המרכזית שמטפלת במשחק! (שם לא טוב)
    if (winner!==null) return // טיפול בזה שלא יהיה ניתן להמשיך לשחק אם יש שלישייה מנצחת - ייצא ולא יעשה כלום כפי שבחרנו לעשות בכל div תא שנלחץ.
    if (board[rowIndex][colIndex].value !== "")  return; // אם השדה הערך בתא שקיבלנו פנוי (אין שם X או O) אז נעדכן את הלוח (כמובן על ידי מטריצת עזר)
    const newBoard = [...board]; // העתקת המערך המקורי לחדש
    newBoard[rowIndex][colIndex].value = currentPlayer; // השמת השחקן הנוכחי באותו מקום
    setBoard(newBoard); // עדכון הסטייט של המערך המקורי

    if (checkWin()){ // עכשיו שוב נבדוק אם יש מנצח אחרי המהלך שקרה
          setWinner(currentPlayer) // נעדכן סטייט ווינר (כדי להציג אותו וכדי לעצור את המשחק שלא ייתן לצייר פעם הבא יותר)
        }else {
        setCurrentPlayer(currentPlayer==="X"? "O" :"X"); // אם אין מנצח פשוט יעדכן את תורו של השחקן
        }
    }

const checkWin =()=>{ // הפונקציה ארוכה מדי - עדיף לחלק
        // אביה לא עשתה לולאה מקוננת כי כאן יש תמיד מספר קטן וקבוע של תאים - 9
    for (let i = 0; i < 3; i++) { // שורות
        console.log(board[i][0].value)
        if (board[i][0].value!==""){
            if (board[i][0].value===board[i][1].value && board[i][1].value===board[i][2].value){
                return true
            }
        }
        if (board[0][i].value!==""){ //עמודות
            if (board[0][i].value===board[1][i].value && board[1][i].value===board[2][i].value){
                return true
            }
        }
    }
    if (board[0][0].value!==""){ // אלכסון ראשי. לא משנה את מי מהתאים שמים בתנאי החיצוני פה - מספיק שאחד ריק אז אין ניצחון עדיין באלכסון
        if (board[0][0].value===board[1][1].value && board[1][1].value===board[2][2].value){
            return true
        }
     }
    if (board[0][2].value!==""){ // אלכסון משני
        if (board[0][2].value===board[1][1].value && board[1][1].value===board[2][0].value){
            return true
        }
    }
    return false;
}

const resetBoard=()=>{ // מתודה להתחלת משחק חדש
    setWinner(null) // חייב למחוק את המנצח הקודם (שינוי הסטייט שוב לנאל)
    setCurrentPlayer("X") // מתחילים תמיד מאיקס
    setBoard(creatBoard()) // ומעדכנים את סטייט הלוח ע״י המתודה של יצירת לוח חדש
}

const print=()=>{ // כותרת
        return (
            <h2>משחק איקס עיגול</h2>
        )
}



    return (
        <div>
            {print() // מתודה להצגת כותרת
            }

            {winner !== null && // רק אם יש מנצח יציג הודעת ניצחון - בכל עדכון תהיה בדיקה
                <p>The winner is {winner}</p>}


            <div className="board-container" //css הצגת הלוח בעזרת מחלקה בקובץ
                 >
                {board.map((row, r) => // החלק שמרנדר את הלוח - מפה מקוננת
                    row.map((col, c) => (
                        // r - row index (=objects array) , c - col index (=cell in internal array)
                        // עבור כל תא בלוח יהיה div ואפשר ככה לשלוט במה נציג ונעשה שם
                        <div
                            key={r + "-" + c} // המפתח של כל אובייקט (תא) במפה - כדי לגשת/לעקוב אחריהם
                            className="board-cell" // הצגת כל תא בעזרת מחלקה בקובץ הcss
                            style={{ color: col.color }} // css (לפי השדה קולור בתא (לפי העמודה בשורה
                            onClick={() => drawPlayer(r ,c)} // כל תא במטריצה הוא div ומגדירים שכל פעם שילחצו עליו אז ייקרא לפונקציה של ציור השחקן שלחץ שם שמקבלת את המיקום r,j.
                            // מבינים שהטיפול בעצירת המשחק והצגת הניצחון גם יהיה מקושר מהמתודה איכשהו (תהיה שם קריאה למתודת עזר שבודקת ניצחון ומעדכנת אם יש מנצח ואז ייצא (או יעדכן סטייט מנצח בסוף המתודה ע״י תנאי נוסף אם אחרי המהלך יש ואז פעם הבא שיקרא לה ישר ייצא).
                            // בכל פעם אחרי זה (הניצחון) שינסו ללחוץ על תא לא יקרה כלום כי האון קליק פה יוביל שוב לאותו תנאי שיש ווינר (לא נאל) במתודת השחקן וישר ייצא.)
                        >
                            {col.value // מה שיוצג בכל תא (div) - תוכן השדה ווליו של האובייקט (עמודה) ז״א X או O
                            }
                        </div>
                    ))
                )}
            </div>

            {/* הוספת כפתור בסוף של התחלת משחק חדש (הלחיצה קוראת למתודה) */}
            <button onClick={resetBoard}>Reset Board</button>

        </div>
    );
}
