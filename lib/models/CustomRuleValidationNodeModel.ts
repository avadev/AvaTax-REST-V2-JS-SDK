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
 * Represents the scheduling options of a single node in a custom rule, used to guide selection of the node's `run` policy.
            
Each list contains execution step names, the same names used by `executionPlan[].step`, listed in order of execution.
`validSteps` is always a subset of `possibleSteps`, which is always a subset of `executableSteps`.
            
Step names are not `run` policy names. Each `run` policy corresponds to the following steps:
- `OnRequest`: `OnRequest`
- `AfterAddressValidation`: `AfterAddressValidation`
- `AfterProfile`: `AfterSourcing`
- `AfterCalc`: `AfterDetails`, `OnResponse`
- `AfterSave`: `OnResponse`
            
A `run` policy can be selected for the node without a scheduling error when any of its steps is listed in `validSteps`.
            
If the rule cannot be scheduled (for example, due to conflicting `run` policies), these lists are still returned
on a best-effort basis alongside the validation error.
 * @export
 * @class CustomRuleValidationNodeModel
 */
 @JsonObject("CustomRuleValidationNodeModel")
 export class CustomRuleValidationNodeModel {
    /**
     * @type {string}
     * @memberof CustomRuleValidationNodeModel
     */
   @JsonProperty("node", String, true)
   node?: string | undefined = undefined;
    /**
     * @type {string[]}
     * @memberof CustomRuleValidationNodeModel
     */
   @JsonProperty("executableSteps", [String], true)
   executableSteps?: string[] | undefined = undefined;
    /**
     * @type {string[]}
     * @memberof CustomRuleValidationNodeModel
     */
   @JsonProperty("possibleSteps", [String], true)
   possibleSteps?: string[] | undefined = undefined;
    /**
     * @type {string[]}
     * @memberof CustomRuleValidationNodeModel
     */
   @JsonProperty("validSteps", [String], true)
   validSteps?: string[] | undefined = undefined;
 }