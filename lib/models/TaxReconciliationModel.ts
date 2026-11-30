/*
 * AvaTax Software Development Kit for JavaScript
 *
 * (c) 2004-2022 Avalara, Inc.
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 *
 * @author     Jonathan Wenger <jonathan.wenger@avalara.com>
 * @author     Sachin Baijal <sachin.baijal@avalara.com>
 * @copyright  2004-2018 Avalara, Inc.
 * @license    https://www.apache.org/licenses/LICENSE-2.0
 * @link       https://github.com/avadev/AvaTax-REST-V2-JS-SDK
 */

import * as Enums from '../enums/index';
import { JsonObject, JsonProperty } from "json2typescript";
import { DateConverter } from "../utils/dateConverter";

/**
 * Nested tax-reconciliation input block. Presence of this node signals that the transaction
should be reconciled against a previously collected tax amount.
 * @export
 * @class TaxReconciliationModel
 */
 @JsonObject("TaxReconciliationModel")
 export class TaxReconciliationModel {
    /**
     * @type {number}
     * @memberof TaxReconciliationModel
     */
   @JsonProperty("collectedTax", Number)
   collectedTax: number = undefined;
    /**
     * @type {Date}
     * @memberof TaxReconciliationModel
     */
   @JsonProperty("originalTransactionDate", DateConverter, true)
   originalTransactionDate?: Date | undefined = undefined;
    /**
     * @type {string}
     * @memberof TaxReconciliationModel
     */
   @JsonProperty("originalTransactionCode", String, true)
   originalTransactionCode?: string | undefined = undefined;
 }