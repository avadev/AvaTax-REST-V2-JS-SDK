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
 * Represents a permission within a permission category option response (matches OpenAPI spec)
 * @export
 * @class PermissionCategoryOptionPermissionDto
 */
 @JsonObject("PermissionCategoryOptionPermissionDto")
 export class PermissionCategoryOptionPermissionDto {
    /**
     * @type {string}
     * @memberof PermissionCategoryOptionPermissionDto
     */
   @JsonProperty("permissionId", String)
   permissionId: string = undefined;
    /**
     * @type {string}
     * @memberof PermissionCategoryOptionPermissionDto
     */
   @JsonProperty("name", String, true)
   name?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof PermissionCategoryOptionPermissionDto
     */
   @JsonProperty("description", String, true)
   description?: string | undefined = undefined;
 }