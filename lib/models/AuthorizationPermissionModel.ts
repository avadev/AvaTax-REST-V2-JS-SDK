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
 * Represents a single Avalara permission as a structured object with
identifier, service, operation, name and description.
 * @export
 * @class AuthorizationPermissionModel
 */
 @JsonObject("AuthorizationPermissionModel")
 export class AuthorizationPermissionModel {
    /**
     * @type {number}
     * @memberof AuthorizationPermissionModel
     */
   @JsonProperty("permissionId", Number, true)
   permissionId?: number | undefined = undefined;
    /**
     * @type {string}
     * @memberof AuthorizationPermissionModel
     */
   @JsonProperty("service", String, true)
   service?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof AuthorizationPermissionModel
     */
   @JsonProperty("operation", String, true)
   operation?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof AuthorizationPermissionModel
     */
   @JsonProperty("name", String, true)
   name?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof AuthorizationPermissionModel
     */
   @JsonProperty("description", String, true)
   description?: string | undefined = undefined;
 }