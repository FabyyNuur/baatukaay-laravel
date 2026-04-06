<?php

namespace App\Support\Helpers;

class PriceToWords
{
    private static array $units = ["", " junni", " milyoŋ (tamndareet)", " milyaar (tamñareet)"];

    private static array $belowTen = [
        "", "benn", "ñaar", "ñett", "ñeent", "juróom",
        "juróom benn", "juróom ñaar", "juróom ñett", "juróom ñeent",
    ];

    private static array $tens = [
        "fukk", "ñaar fukk", "ñett fukk", "ñeent fukk", "juróom fukk",
        "Juróom benn fukk", "Juróom Ñaar fukk", "Juróom Ñett fukk", "Juróom Ñeent fukk",
    ];

    public static function convert(int $num): string
    {
        if ($num === 0) {
            return "tus";
        }

        $parts = explode(".", (string)$num);
        $integerPart = (int)($parts[0] ?? 0);
        $decimalPart = isset($parts[1]) ? (int)$parts[1] : 0;

        $integerResult = "";
        $level = 0;
        while ($integerPart > 0) {
            $chunk = $integerPart % 1000;
            if ($chunk !== 0) {
                $chunkWords = self::toWords($chunk, $level);
                $integerResult = $chunkWords . self::$units[$level] .
                    ($integerResult ? " ak " . $integerResult : "");
            }
            $integerPart = (int)($integerPart / 1000);
            $level++;
        }

        $decimalResult = "";
        $level = 0;
        while ($decimalPart > 0) {
            $chunk = $decimalPart % 1000;
            if ($chunk !== 0) {
                $decimalResult = self::toWords($chunk, $level) . self::$units[$level] .
                    ($decimalResult ? " " . $decimalResult : "");
            }
            $decimalPart = (int)($decimalPart / 1000);
            $level++;
        }

        $decimalResult = $decimalPart > 0 ? "ak " . $decimalResult : "";

        return trim($integerResult . ($decimalResult ? " " . trim($decimalResult) : ""));
    }

    private static function toWords(int $num, int $level): string
    {
        if ($num === 0) return "";
        if ($num === 1 && $level === 1) return "";
        if ($num === 100) return "téeméer";

        if ($num < 10) return self::$belowTen[$num];

        if ($num < 20) {
            $remainder = $num - 10;
            return "fukk" . ($remainder > 0 ? " ak " . self::$belowTen[$remainder] : "");
        }

        if ($num < 100) {
            $tensIndex = (int)($num / 10) - 1;
            $remainder = $num % 10;
            return self::$tens[$tensIndex] .
                ($remainder > 0 ? " ak " . self::$belowTen[$remainder] : "");
        }

        if ($num < 1000) {
            $hundreds = (int)($num / 100);
            $remainder = $num % 100;
            return self::$belowTen[$hundreds] . " téeméer" .
                ($remainder > 0 ? " ak " . self::toWords($remainder, $level) : "");
        }

        return "";
    }
}
