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
 * A partial item. `itemId` or `itemCode` identifies the item, and at least one of the other fields
must be supplied with a value; an item with identity only (status only) is a failed row. Omitted, null or
empty fields are left unchanged, so a field cannot be cleared. Any other field in the object (for example
`classifications`, `parameters`, `customParameters`, `properties` or an unknown field) is ignored.
 * @export
 * @class ItemBulkUpdateItemModel
 */
 @JsonObject("ItemBulkUpdateItemModel")
 export class ItemBulkUpdateItemModel {
    /**
     * @type {number}
     * @memberof ItemBulkUpdateItemModel
     */
   @JsonProperty("itemId", Number, true)
   itemId?: number | undefined = undefined;
    /**
     * @type {string}
     * @memberof ItemBulkUpdateItemModel
     */
   @JsonProperty("itemCode", String, true)
   itemCode?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof ItemBulkUpdateItemModel
     */
   @JsonProperty("description", String, true)
   description?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof ItemBulkUpdateItemModel
     */
   @JsonProperty("taxCode", String, true)
   taxCode?: string | undefined = undefined;
    /**
     * @type {number}
     * @memberof ItemBulkUpdateItemModel
     */
   @JsonProperty("taxCodeId", Number, true)
   taxCodeId?: number | undefined = undefined;
    /**
     * @type {string}
     * @memberof ItemBulkUpdateItemModel
     */
   @JsonProperty("itemType", String, true)
   itemType?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof ItemBulkUpdateItemModel
     */
   @JsonProperty("itemGroup", String, true)
   itemGroup?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof ItemBulkUpdateItemModel
     */
   @JsonProperty("category", String, true)
   category?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof ItemBulkUpdateItemModel
     */
   @JsonProperty("source", String, true)
   source?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof ItemBulkUpdateItemModel
     */
   @JsonProperty("sourceEntityId", String, true)
   sourceEntityId?: string | undefined = undefined;
 }