BEGIN

    let length = 0;
    let wordCount = 1;
    let vowelCount = 0;

    PRINT("Enter a sentence ending with a point.");

    let c;

    do {
        c = READ_CHARACTER();   // read one character at a time

        length = length + 1;

        if (c === " ") {
            wordCount = wordCount + 1;
        }

        if (c === "a" || c === "e" || c === "i" || c === "o" || c === "u" ||
            c === "A" || c === "E" || c === "I" || c === "O" || c === "U") {
            vowelCount = vowelCount + 1;
        }

    } while (c !== ".");   // stop when point is read

    PRINT("Length = " + length);
    PRINT("Words = " + wordCount);
    PRINT("Vowels = " + vowelCount);

END
