// @ts-check
import { createStatementData } from "./createStatementData.js";

/**
 * @typedef {Object} Perf
 * @property {string} playID - The ID if the play
 * @property {number} audience
 */

/**
 * @typedef {Object} Invoice
 * @property {string} customer - The Customer responsible for the invoice
 * @property {Perf[]} performances
 */

/**
 * @typedef {Object} PlayData
 * @property {string} name - the name of the play
 * @property {String} type - the type of the play
 */

/**
 * @typedef {Object.<string, PlayData>} Plays
 */

/**
 *
 * @param {Invoice} invoice
 * @param {Plays} plays
 */
export function statement(invoice, plays) {
  return renderPlainText(createStatementData(invoice, plays));
}

function renderPlainText(data) {
  let result = `Statement for ${data.customer}\n`;
  for (let perf of data.performances) {
    result += ` ${perf.play.name}: ${usd(perf.amount)} (${perf.audience} seats)\n`;
  }
  result += `Amount owed is ${usd(data.totalAmount)}\n`;
  result += `You earned ${data.totalVolumeCredits} credits\n`;

  return result;

  function usd(value) {
    return new Intl.NumberFormat("en-us", { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format(
      value / 100
    );
  }
}

/**
 *
 * @param {Invoice} invoice
 * @param {Plays} plays
 */
export function htmlStatement(invoice, plays) {
  return renderHtml(createStatementData(invoice, plays));
}

function renderHtml(data) {
  let result = `<h1>Statement for ${data.customer}</h1>\n`;
  result += "<table>\n";
  result += "<tr><th>play</th><th>seats</th><th>cost</th></tr>\n";
  for (let perf of data.performances) {
    result += ` <tr><td>${perf.play.name}</td><td>${perf.audience}</td>`;
    result += `<td>${usd(perf.amount)}</td></tr>\n`;
  }
  result += "</table>\n";
  result += `<p>Amount owed is <em>${usd(data.totalAmount)}</em></p>\n`;
  result += `<p>You earned <em>${data.totalVolumeCredits}<em> credits</p>\n`;

  return result;

  function usd(value) {
    return new Intl.NumberFormat("en-us", { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format(
      value / 100
    );
  }
}
