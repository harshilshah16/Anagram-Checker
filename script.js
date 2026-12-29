function check()
{
    let s1 = prompt("Enter first string: ").toUpperCase();
    if( s1 === "" )
    {
        alert("Cannot be Empty");
        return;
    }

    let s2 = prompt("Enter second string: ").toUpperCase();
    if( s2 === "" )
    {
        alert("Cannot be Empty");
        return;
    }

    let a1 = s1.split("");
    let a2 = s2.split("");

    a1 = a1.sort();
    a2 = a2.sort();

    let s3 = a1.join("");
    let s4 = a2.join("");

    if( s3 === s4 )
    {
        alert("It is an Anagram.");
    }
    else{
        alert("It is not an Anagram");
    }
}
check();