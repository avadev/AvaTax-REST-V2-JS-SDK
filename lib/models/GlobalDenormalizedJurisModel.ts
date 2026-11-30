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
 * Represents a single legal taxing jurisdiction within a specific tax region, sourced from the
AvaTaxGlobal database.
 * @export
 * @class GlobalDenormalizedJurisModel
 */
 @JsonObject("GlobalDenormalizedJurisModel")
 export class GlobalDenormalizedJurisModel {
    /**
     * @type {number}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("jurisdictionId", Number, true)
   jurisdictionId?: number | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("jurisdictionCode", String, true)
   jurisdictionCode?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("jurisdictionTypeId", String, true)
   jurisdictionTypeId?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("longName", String, true)
   longName?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("shortName", String, true)
   shortName?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("country", String, true)
   country?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("state", String, true)
   state?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("county", String, true)
   county?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("city", String, true)
   city?: string | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("effDate", DateConverter, true)
   effDate?: Date | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("endDate", DateConverter, true)
   endDate?: Date | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("signatureCode", String, true)
   signatureCode?: string | undefined = undefined;
    /**
     * @type {number}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("reportLevel", Number, true)
   reportLevel?: number | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("createDate", DateConverter, true)
   createDate?: Date | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalDenormalizedJurisModel
     */
   @JsonProperty("modifiedDate", DateConverter, true)
   modifiedDate?: Date | undefined = undefined;
 }