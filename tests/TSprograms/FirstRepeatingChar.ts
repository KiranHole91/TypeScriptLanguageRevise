
// O(n^2): compare each char with every other position
function withBruteForce(str : string) : string
{
    for (let i=0; i<str.length; i++)
    {
        for(let j=i+1; j< str.length; j++)
        {
            if(str.charAt(i) === str.charAt(j))
            {
                return str.charAt(i);
            }
        }
    }

    return "";

}

// O(n^2): repeats if first and last occurrence are different indexes
function withTwoPointers(str : string) : string
{
    for (let i=0; i< str.length; i++)
    {
        const ch = str.charAt(i);
        if(str.indexOf(ch) !== str.lastIndexOf(ch))
        {
            return ch;
        }
    }
    return "";
}

// O(n): count every char, then return the first with count > 1
function withMap(str : string) : string
{
    const count = new Map<string, number>();
    for (const ch of str)
    {
        count.set(ch, (count.get(ch) ?? 0) + 1);
    }
    for (const ch of str)
    {
        if((count.get(ch) ?? 0) > 1)
        {
            return ch;
        }
    }
    return "";
}

console.log(withBruteForce("abakckab"));
console.log(withTwoPointers("abakckab"));
console.log(withMap("abakckab"));
