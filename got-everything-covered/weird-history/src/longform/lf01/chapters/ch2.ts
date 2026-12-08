import React from "react";
import { BeatProps } from "../timeline";
import { B21MosquitoKing, B24Jungle } from "../scenes/Ch2Coast";
import { B22Grant, B23Price } from "../scenes/Ch2Grant";
import { B25Arrival, B26Reception } from "../scenes/Ch2London";
import { B27Describe, B28StJoseph, B29Riches } from "../scenes/Ch2Fantasy";
import { B211Guidebook, B212Author } from "../scenes/Ch2Book";
import { B213Offices, B214Loan, B215Board } from "../scenes/Ch2Selling";
import { B216Printer, B217Savings, B218Poster } from "../scenes/Ch2Settlers";
import { B210aTitles, B210bPaperwork, B210State } from "../scenes/Ch2State";

/** Chapter 2, Inventing a Country. */
export const CH2_BEATS: Record<string, React.FC<BeatProps>> = {
  "2.1": B21MosquitoKing,
  "2.2": B22Grant,
  "2.3": B23Price,
  "2.4": B24Jungle,
  "2.5": B25Arrival,
  "2.6": B26Reception,
  "2.7": B27Describe,
  "2.8": B28StJoseph,
  "2.9": B29Riches,
  "2.10": B210State,
  "2.10a": B210aTitles,
  "2.10b": B210bPaperwork, "2.11": B211Guidebook, "2.12": B212Author, "2.13": B213Offices, "2.14": B214Loan, "2.15": B215Board, "2.16": B216Printer, "2.17": B217Savings, "2.18": B218Poster,
};
