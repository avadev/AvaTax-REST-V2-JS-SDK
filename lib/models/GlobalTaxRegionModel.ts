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
import { GlobalDenormalizedJurisModel } from "./GlobalDenormalizedJurisModel";
import { JsonObject, JsonProperty } from "json2typescript";
import { DateConverter } from "../utils/dateConverter";

/**
 * The tax region model for data sourced from the AvaTaxGlobal database.
 * @export
 * @class GlobalTaxRegionModel
 */
 @JsonObject("GlobalTaxRegionModel")
 export class GlobalTaxRegionModel {
    /**
     * @type {number}
     * @memberof GlobalTaxRegionModel
     */
   @JsonProperty("taxRegionId", Number, true)
   taxRegionId?: number | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalTaxRegionModel
     */
   @JsonProperty("country", String, true)
   country?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalTaxRegionModel
     */
   @JsonProperty("state", String, true)
   state?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalTaxRegionModel
     */
   @JsonProperty("county", String, true)
   county?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalTaxRegionModel
     */
   @JsonProperty("city", String, true)
   city?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalTaxRegionModel
     */
   @JsonProperty("taxRegionName", String, true)
   taxRegionName?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalTaxRegionModel
     */
   @JsonProperty("taxRegionSignatureCode", String, true)
   taxRegionSignatureCode?: string | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalTaxRegionModel
     */
   @JsonProperty("effDate", DateConverter, true)
   effDate?: Date | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalTaxRegionModel
     */
   @JsonProperty("endDate", DateConverter, true)
   endDate?: Date | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalTaxRegionModel
     */
   @JsonProperty("createDate", DateConverter, true)
   createDate?: Date | undefined = undefined;
    /**
     * @type {GlobalDenormalizedJurisModel[]}
     * @memberof GlobalTaxRegionModel
     */
   @JsonProperty("jurisdictions", [GlobalDenormalizedJurisModel], true)
   jurisdictions?: GlobalDenormalizedJurisModel[] | undefined = undefined;
 }