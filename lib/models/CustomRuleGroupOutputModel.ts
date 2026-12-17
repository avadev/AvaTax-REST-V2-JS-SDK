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
Groups execute in ascending position order; every company also has a virtual default group
(ID 0) which contains all rules that are not assigned to a group.
 * @export
 * @class CustomRuleGroupOutputModel
 */
 @JsonObject("CustomRuleGroupOutputModel")
 export class CustomRuleGroupOutputModel {
    /**
     * @type {number}
     * @memberof CustomRuleGroupOutputModel
     */
   @JsonProperty("id", Number, true)
   id?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof CustomRuleGroupOutputModel
     */
   @JsonProperty("companyId", Number, true)
   companyId?: number | undefined = undefined;
    /**
     * @type {string}
     * @memberof CustomRuleGroupOutputModel
     */
   @JsonProperty("name", String, true)
   name?: string | undefined = undefined;
    /**
     * @type {number}
     * @memberof CustomRuleGroupOutputModel
     */
   @JsonProperty("position", Number, true)
   position?: number | undefined = undefined;
    /**
     * @type {boolean}
     * @memberof CustomRuleGroupOutputModel
     */
   @JsonProperty("isDefault", Boolean, true)
   isDefault?: boolean | undefined = undefined;
 }