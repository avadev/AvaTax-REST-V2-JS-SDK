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
 * The tax rate model for data sourced from the AvaTaxGlobal database.
 * @export
 * @class GlobalTaxRateModel
 */
 @JsonObject("GlobalTaxRateModel")
 export class GlobalTaxRateModel {
    /**
     * @type {number}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("taxRateId", Number, true)
   taxRateId?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("rate", Number, true)
   rate?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("jurisdictionId", Number, true)
   jurisdictionId?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("taxRegionId", Number, true)
   taxRegionId?: number | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("effDate", DateConverter, true)
   effDate?: Date | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("endDate", DateConverter, true)
   endDate?: Date | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("rateTypeId", String, true)
   rateTypeId?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("taxTypeId", String, true)
   taxTypeId?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("taxName", String, true)
   taxName?: string | undefined = undefined;
    /**
     * @type {number}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("unitOfBasisId", Number, true)
   unitOfBasisId?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("rateTypeTaxTypeMappingId", Number, true)
   rateTypeTaxTypeMappingId?: number | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("createDate", DateConverter, true)
   createDate?: Date | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("source", String, true)
   source?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("currencyCode", String, true)
   currencyCode?: string | undefined = undefined;
    /**
     * @type {number}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("uomId", Number, true)
   uomId?: number | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("modifiedDate", DateConverter, true)
   modifiedDate?: Date | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalTaxRateModel
     */
   @JsonProperty("country", String, true)
   country?: string | undefined = undefined;
 }