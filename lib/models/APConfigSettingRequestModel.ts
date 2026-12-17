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
 * AP Config Setting Request Model
 * @export
 * @class APConfigSettingRequestModel
 */
 @JsonObject("APConfigSettingRequestModel")
 export class APConfigSettingRequestModel {
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("amount", Number, true)
   amount?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("amountToMarkForReview", Number, true)
   amountToMarkForReview?: number | undefined = undefined;
    /**
     * @type {boolean}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("ignoreThresholdWhenVCTZero", Boolean, true)
   ignoreThresholdWhenVCTZero?: boolean | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("varianceForIgnore", Number, true)
   varianceForIgnore?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("varianceForAccrue", Number, true)
   varianceForAccrue?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("variancePercent", Number, true)
   variancePercent?: number | undefined = undefined;
    /**
     * @type {Enums.ApConfigToleranceType}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("apConfigToleranceType", Enums.ApConfigToleranceTypeConverter, true)
   apConfigToleranceType?: Enums.ApConfigToleranceType | undefined = undefined;
    /**
     * @type {Enums.TaxVarianceThresholdType}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("taxVarianceThresholdType", Enums.TaxVarianceThresholdTypeConverter, true)
   taxVarianceThresholdType?: Enums.TaxVarianceThresholdType | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("payAsBilledNoAccrual", Number, true)
   payAsBilledNoAccrual?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("payAsBilledNoAccrualPercent", Number, true)
   payAsBilledNoAccrualPercent?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("payAsBilledAccrueUndercharge", Number, true)
   payAsBilledAccrueUndercharge?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("payAsBilledAccrueUnderchargePercent", Number, true)
   payAsBilledAccrueUnderchargePercent?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("shortPayItemsAccrueUndercharge", Number, true)
   shortPayItemsAccrueUndercharge?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("shortPayItemsAccrueUnderchargePercent", Number, true)
   shortPayItemsAccrueUnderchargePercent?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("markForReviewUndercharge", Number, true)
   markForReviewUndercharge?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("markForReviewUnderchargePercent", Number, true)
   markForReviewUnderchargePercent?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("rejectUndercharge", Number, true)
   rejectUndercharge?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("rejectUnderchargePercent", Number, true)
   rejectUnderchargePercent?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("payAsBilledOvercharge", Number, true)
   payAsBilledOvercharge?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("payAsBilledOverchargePercent", Number, true)
   payAsBilledOverchargePercent?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("shortPayAvalaraCalculated", Number, true)
   shortPayAvalaraCalculated?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("shortPayAvalaraCalculatedPercent", Number, true)
   shortPayAvalaraCalculatedPercent?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("shortPayItemsAccrueOvercharge", Number, true)
   shortPayItemsAccrueOvercharge?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("shortPayItemsAccrueOverchargePercent", Number, true)
   shortPayItemsAccrueOverchargePercent?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("markForReviewOvercharge", Number, true)
   markForReviewOvercharge?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("markForReviewOverchargePercent", Number, true)
   markForReviewOverchargePercent?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("rejectOvercharge", Number, true)
   rejectOvercharge?: number | undefined = undefined;
    /**
     * @type {number}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("rejectOverchargePercent", Number, true)
   rejectOverchargePercent?: number | undefined = undefined;
    /**
     * @type {boolean}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("isActive", Boolean, true)
   isActive?: boolean | undefined = undefined;
    /**
     * @type {string}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("country", String, true)
   country?: string | undefined = undefined;
    /**
     * @type {string}
     * @memberof APConfigSettingRequestModel
     */
   @JsonProperty("currencyCode", String, true)
   currencyCode?: string | undefined = undefined;
 }