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
 * Nested tax-reconciliation response block. Returned whenever the request carried a
Avalara.AvaTax.AccountServices.Models.Actions.TaxReconciliationModel.
 * @export
 * @class TaxReconciliationOutputModel
 */
 @JsonObject("TaxReconciliationOutputModel")
 export class TaxReconciliationOutputModel {
    /**
     * @type {number}
     * @memberof TaxReconciliationOutputModel
     */
   @JsonProperty("collectedTax", Number, true)
   collectedTax?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof TaxReconciliationOutputModel
     */
   @JsonProperty("calculatedTax", Number, true)
   calculatedTax?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof TaxReconciliationOutputModel
     */
   @JsonProperty("finalTaxToRemit", Number, true)
   finalTaxToRemit?: number | undefined = undefined;
    /**
     * @type {Enums.TaxBasis}
     * @memberof TaxReconciliationOutputModel
     */
   @JsonProperty("finalTaxBasis", Enums.TaxBasisConverter, true)
   finalTaxBasis?: Enums.TaxBasis | undefined = undefined;
    /**
     * @type {number}
     * @memberof TaxReconciliationOutputModel
     */
   @JsonProperty("taxVariance", Number, true)
   taxVariance?: number | undefined = undefined;
    /**
     * @type {Date}
     * @memberof TaxReconciliationOutputModel
     */
   @JsonProperty("originalTransactionDate", DateConverter, true)
   originalTransactionDate?: Date | undefined = undefined;
    /**
     * @type {string}
     * @memberof TaxReconciliationOutputModel
     */
   @JsonProperty("originalTransactionCode", String, true)
   originalTransactionCode?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof TaxReconciliationOutputModel
     */
   @JsonProperty("varianceResolutionReason", String, true)
   varianceResolutionReason?: string | undefined = undefined;
 }