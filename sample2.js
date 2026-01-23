ALGORITHM SumOfDistinctElements
VAR
    set1, set2 : ARRAY OF INTEGER
    i, j       : INTEGER
    sum        : INTEGER
    found      : BOOLEAN

BEGIN
    sum ← 0

    // Elements in set1 not in set2
    FOR i ← 0 TO length(set1) - 1 DO
        found ← FALSE
        FOR j ← 0 TO length(set2) - 1 DO
            IF set1[i] = set2[j] THEN
                found ← TRUE
            END_IF
        END_FOR

        IF found = FALSE THEN
            sum ← sum + set1[i]
        END_IF
    END_FOR

    // Elements in set2 not in set1
    FOR i ← 0 TO length(set2) - 1 DO
        found ← FALSE
        FOR j ← 0 TO length(set1) - 1 DO
            IF set2[i] = set1[j] THEN
                found ← TRUE
            END_IF
        END_FOR

        IF found = FALSE THEN
            sum ← sum + set2[i]
        END_IF
    END_FOR

    WRITE sum
END

PROCEDURE Dot_Product(v1, v2, ps)
VAR
    i : INTEGER
BEGIN
    ps ← 0

    FOR i ← 0 TO length(v1) - 1 DO
        ps ← ps + (v1[i] * v2[i])
    END_FOR
END

ALGORITHM CheckOrthogonal_Procedure
VAR
    v1, v2 : ARRAY OF REAL
    ps     : REAL
BEGIN
    CALL Dot_Product(v1, v2, ps)

    IF ps = 0 THEN
        WRITE "Vectors are orthogonal"
    ELSE
        WRITE "Vectors are not orthogonal"
    END_IF
END

FUNCTION Dot_Product(v1, v2) : REAL
VAR
    i  : INTEGER
    ps : REAL
BEGIN
    ps ← 0

    FOR i ← 0 TO length(v1) - 1 DO
        ps ← ps + (v1[i] * v2[i])
    END_FOR

    RETURN ps
END

ALGORITHM CheckOrthogonal_Function
VAR
    v1, v2 : ARRAY OF REAL
    ps     : REAL
BEGIN
    ps ← Dot_Product(v1, v2)

    IF ps = 0 THEN
        WRITE "Vectors are orthogonal"
    ELSE
        WRITE "Vectors are not orthogonal"
    END_IF
END
