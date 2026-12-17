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
 * A Rule Group groups custom rules and determines the order in which they execute.
New groups are added after the company's existing groups; use the group order endpoint to move them.
 * @export
 * @class CustomRuleGroupInputModel
 */
 @JsonObject("CustomRuleGroupInputModel")
 export class CustomRuleGroupInputModel {
    /**
     * @type {string}
     * @memberof CustomRuleGroupInputModel
     */
   @JsonProperty("name", String)
   name: string = undefined;
 }