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
 * The tax region jurisdiction model for data sourced from the AvaTaxGlobal database.
 * @export
 * @class GlobalTaxRegionJurisdictionModel
 */
 @JsonObject("GlobalTaxRegionJurisdictionModel")
 export class GlobalTaxRegionJurisdictionModel {
    /**
     * @type {number}
     * @memberof GlobalTaxRegionJurisdictionModel
     */
   @JsonProperty("jurisdictionId", Number, true)
   jurisdictionId?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof GlobalTaxRegionJurisdictionModel
     */
   @JsonProperty("taxRegionId", Number, true)
   taxRegionId?: number | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalTaxRegionJurisdictionModel
     */
   @JsonProperty("effDate", DateConverter, true)
   effDate?: Date | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalTaxRegionJurisdictionModel
     */
   @JsonProperty("endDate", DateConverter, true)
   endDate?: Date | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalTaxRegionJurisdictionModel
     */
   @JsonProperty("signatureCode", String, true)
   signatureCode?: string | undefined = undefined;
    /**
     * @type {number}
     * @memberof GlobalTaxRegionJurisdictionModel
     */
   @JsonProperty("reportLevel", Number, true)
   reportLevel?: number | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalTaxRegionJurisdictionModel
     */
   @JsonProperty("createDate", DateConverter, true)
   createDate?: Date | undefined = undefined;
    /**
     * @type {Date}
     * @memberof GlobalTaxRegionJurisdictionModel
     */
   @JsonProperty("modifiedDate", DateConverter, true)
   modifiedDate?: Date | undefined = undefined;
    /**
     * @type {string}
     * @memberof GlobalTaxRegionJurisdictionModel
     */
   @JsonProperty("country", String, true)
   country?: string | undefined = undefined;
 }