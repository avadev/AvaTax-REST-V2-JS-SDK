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
import { CertificateProductExemptionTaxCodeModel } from "./CertificateProductExemptionTaxCodeModel";
import { JsonObject, JsonProperty } from "json2typescript";
import { DateConverter } from "../utils/dateConverter";

/**
 * A product exemption category groups the tax codes an exemption certificate can be limited to.
A certificate limited to one or more categories is only exempt for transaction lines whose tax
code belongs to one of those categories.
            
Categories are configured in the exemption certificate management portal and are identified by name.
The full list can be obtained by calling the `ListCertificateProductExemptionCategories` API.
            
When creating or updating a certificate, only `name` is used; `taxCodes` is ignored.
 * @export
 * @class CertificateProductExemptionCategoryModel
 */
 @JsonObject("CertificateProductExemptionCategoryModel")
 export class CertificateProductExemptionCategoryModel {
    /**
     * @type {string}
     * @memberof CertificateProductExemptionCategoryModel
     */
   @JsonProperty("name", String, true)
   name?: string | undefined = undefined;
    /**
     * @type {CertificateProductExemptionTaxCodeModel[]}
     * @memberof CertificateProductExemptionCategoryModel
     */
   @JsonProperty("taxCodes", [CertificateProductExemptionTaxCodeModel], true)
   taxCodes?: CertificateProductExemptionTaxCodeModel[] | undefined = undefined;
 }