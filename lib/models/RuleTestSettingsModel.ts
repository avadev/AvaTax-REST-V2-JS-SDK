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
 * Settings used by the Test Transaction endpoint to control which rules execute on a single
test transaction. The default values correspond to executing all production rules exactly
the same way they would execute on a real transaction.
 * @export
 * @class RuleTestSettingsModel
 */
 @JsonObject("RuleTestSettingsModel")
 export class RuleTestSettingsModel {
    /**
     * @type {boolean}
     * @memberof RuleTestSettingsModel
     */
   @JsonProperty("includeAdvancedRules", Boolean, true)
   includeAdvancedRules?: boolean | undefined = undefined;
    /**
     * @type {number[]}
     * @memberof RuleTestSettingsModel
     */
   @JsonProperty("excludeCustomRuleIds", [Number], true)
   excludeCustomRuleIds?: number[] | undefined = undefined;
    /**
     * @type {number[]}
     * @memberof RuleTestSettingsModel
     */
   @JsonProperty("includeCustomRuleIds", [Number], true)
   includeCustomRuleIds?: number[] | undefined = undefined;
    /**
     * @type {boolean}
     * @memberof RuleTestSettingsModel
     */
   @JsonProperty("includeEnabledCustomRules", Boolean, true)
   includeEnabledCustomRules?: boolean | undefined = undefined;
    /**
     * @type {boolean}
     * @memberof RuleTestSettingsModel
     */
   @JsonProperty("includeDraftCustomRules", Boolean, true)
   includeDraftCustomRules?: boolean | undefined = undefined;
 }