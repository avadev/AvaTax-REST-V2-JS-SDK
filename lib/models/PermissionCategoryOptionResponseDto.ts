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
import { PermissionCategoryOptionPermissionDto } from "./PermissionCategoryOptionPermissionDto";
import { JsonObject, JsonProperty } from "json2typescript";
import { DateConverter } from "../utils/dateConverter";

/**
 * Response DTO for Permission Category Option that includes associated permissions
This is used for API responses that need the full permission category option with its permissions
 * @export
 * @class PermissionCategoryOptionResponseDto
 */
 @JsonObject("PermissionCategoryOptionResponseDto")
 export class PermissionCategoryOptionResponseDto {
    /**
     * @type {string}
     * @memberof PermissionCategoryOptionResponseDto
     */
   @JsonProperty("permissionCategoryOptionId", String, true)
   permissionCategoryOptionId?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof PermissionCategoryOptionResponseDto
     */
   @JsonProperty("categoryName", String, true)
   categoryName?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof PermissionCategoryOptionResponseDto
     */
   @JsonProperty("permissionOption", String, true)
   permissionOption?: string | undefined = undefined;
    /**
     * @type {object}
     * @memberof PermissionCategoryOptionResponseDto
     */
   @JsonProperty("metadata", Object, true)
   metadata?: object | undefined = undefined;
    /**
     * @type {string}
     * @memberof PermissionCategoryOptionResponseDto
     */
   @JsonProperty("description", String, true)
   description?: string | undefined = undefined;
    /**
     * @type {PermissionCategoryOptionPermissionDto[]}
     * @memberof PermissionCategoryOptionResponseDto
     */
   @JsonProperty("permissions", [PermissionCategoryOptionPermissionDto], true)
   permissions?: PermissionCategoryOptionPermissionDto[] | undefined = undefined;
 }