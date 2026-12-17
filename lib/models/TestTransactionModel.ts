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
import { CreateTransactionModel } from "./CreateTransactionModel";
import { RuleTestSettingsModel } from "./RuleTestSettingsModel";
import { JsonObject, JsonProperty } from "json2typescript";
import { DateConverter } from "../utils/dateConverter";

/**
 * Request body for the `POST /api/v2/transactions/testrules` endpoint.
            
Wraps a standard `CreateTransactionModel` with test settings used to, for example,
control which rules are evaluated, and an opt-in flag that allows the caller to submit an
Invoice document type. By default the endpoint refuses Invoice types because test transactions
must never persist to the document store.
 * @export
 * @class TestTransactionModel
 */
 @JsonObject("TestTransactionModel")
 export class TestTransactionModel {
    /**
     * @type {CreateTransactionModel}
     * @memberof TestTransactionModel
     */
   @JsonProperty("createTransactionModel", CreateTransactionModel, true)
   createTransactionModel?: CreateTransactionModel | undefined = undefined;
    /**
     * @type {RuleTestSettingsModel}
     * @memberof TestTransactionModel
     */
   @JsonProperty("ruleTestSettings", RuleTestSettingsModel, true)
   ruleTestSettings?: RuleTestSettingsModel | undefined = undefined;
    /**
     * @type {boolean}
     * @memberof TestTransactionModel
     */
   @JsonProperty("allowInvoice", Boolean, true)
   allowInvoice?: boolean | undefined = undefined;
 }