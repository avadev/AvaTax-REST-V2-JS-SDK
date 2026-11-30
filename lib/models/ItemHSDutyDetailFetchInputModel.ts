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
 * Represents input model for the JSON pass-through HS Duty Detail fetch request.
 * @export
 * @class ItemHSDutyDetailFetchInputModel
 */
 @JsonObject("ItemHSDutyDetailFetchInputModel")
 export class ItemHSDutyDetailFetchInputModel {
    /**
     * @type {number}
     * @memberof ItemHSDutyDetailFetchInputModel
     */
   @JsonProperty("itemId", Number, true)
   itemId?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof ItemHSDutyDetailFetchInputModel
     */
   @JsonProperty("companyId", Number, true)
   companyId?: number | undefined = undefined;
    /**
     * @type {string}
     * @memberof ItemHSDutyDetailFetchInputModel
     */
   @JsonProperty("countryOfImport", String)
   countryOfImport: string = undefined;
    /**
     * @type {string}
     * @memberof ItemHSDutyDetailFetchInputModel
     */
   @JsonProperty("countryOfExport", String)
   countryOfExport: string = undefined;
    /**
     * @type {string}
     * @memberof ItemHSDutyDetailFetchInputModel
     */
   @JsonProperty("countryOfOrigin", String)
   countryOfOrigin: string = undefined;
    /**
     * @type {string}
     * @memberof ItemHSDutyDetailFetchInputModel
     */
   @JsonProperty("manufacturerName", String, true)
   manufacturerName?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof ItemHSDutyDetailFetchInputModel
     */
   @JsonProperty("hscode", String)
   hscode: string = undefined;
    /**
     * @type {Date}
     * @memberof ItemHSDutyDetailFetchInputModel
     */
   @JsonProperty("startDate", DateConverter, true)
   startDate?: Date | undefined = undefined;
    /**
     * @type {Date}
     * @memberof ItemHSDutyDetailFetchInputModel
     */
   @JsonProperty("endDate", DateConverter, true)
   endDate?: Date | undefined = undefined;
 }