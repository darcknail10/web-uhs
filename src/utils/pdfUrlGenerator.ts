/*
 * Created Date: February 13th 2025, 1:35:10 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: March 18th 2025, 9:37:25 pm
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

const capitalizeFirstLetter = (string: string): string => {
  return string?.charAt(0).toUpperCase() + string.slice(1)
}

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
const generate = x => {
  const Address = ''
  const Address2 = ''
  let src = ''
  let iframetext = ''

  if (x.dept_code == 'CHEMISTRY') {
    if (x.site == 'C') {
      src = Address + '/gw/pxiresulta/ChemistryPXI/PrintChemistryReport/'
      iframetext =
        src +
        x.Request_No +
        '/' +
        x.Patient_No +
        '/' +
        x.Account_No +
        '/' +
        x.ExamCode
    } else if (x.site == 'M') {
      if (x.ExamType == 'ogtt') {
        src = Address + '/gw/pxiresulta/ChemistryPXI/PrintChemistryogttReportM/'
        iframetext =
          src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
      } else {
        src = Address + '/gw/pxiresulta/ChemistryPXI/PrintChemistryReportM/'
        iframetext =
          src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
      }
    }
  } else if (x.dept_code == 'IMMUNOLOGY') {
    if (x.site == 'M') {
      src = Address + '/gw/pxiresulta/ImmunologyPXI/PrintImmunologyReportM/'
      iframetext =
        src +
        x.Request_No +
        '/' +
        x.Patient_No +
        '/' +
        x.Account_No +
        '/' +
        x.ExamType
    } else if (x.site == 'C') {
      src = Address + '/gw/pxiresulta/SpecialChemistryPXI/PrintImmunoReport/'
      iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
    }
  } else if (x.dept_code == 'URINALYSIS') {
    if (x.site == 'C') {
      src = Address + '/gw/pxiresulta/ClinMicPXI/PrintUrineReport/'
      iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
    } else if (x.site == 'M') {
      src = Address + '/gw/pxiresulta/ClinMicPXI/PrintUrineReportM/'
      iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
    }
  } else if (x.dept_code == 'FECALYSIS') {
    if (x.site == 'C') {
      src = Address + '/gw/pxiresulta/ClinMicPXI/PrintStoolReport/'
      iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
    } else if (x.site == 'M') {
      src = Address + '/gw/pxiresulta/ClinMicPXI/PrintStoolReportM/'
      iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
    }
  } else if (x.dept_code == 'HEMATOLOGY') {
    if (x.site == 'C') {
      if (x.ExamType == 'CBC') {
        if (
          x.productname == 'COMPLETE BLOOD COUNT' ||
          x.productname == 'COMPLETE BLOOD COUNT (CBC)' ||
          x.product_name == 'COMPLETE BLOOD COUNT' ||
          x.product_name == 'COMPLETE BLOOD COUNT (CBC)'
        ) {
          src =
            Address + '/gw/pxiresulta/HematologyPXI/PrintHematologyCBCReport/'
          iframetext =
            src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
        } else {
          src =
            Address +
            '/gw/pxiresulta/HematologyPXI/PrintHematologyOthersCBCReport/'
          iframetext =
            src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
        }
      } else if (x.ExamType == 'PTT') {
        src =
          Address +
          '/gw/pxiresulta/HematologyPXI/PrintHematologyOthersPTReport/'
        iframetext =
          src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
      } else if (x.ExamType == 'HEM') {
        src =
          Address + '/gw/pxiresulta/HematologyPXI/PrintHematologyResultsReport/'
        iframetext =
          src +
          x.Request_No +
          '/' +
          x.Patient_No +
          '/' +
          x.Account_No +
          '/' +
          x.ExamCode
      }
    } else if (x.site == 'M') {
      if (x.ExamType == 'hematology') {
        src =
          Address + '/gw/pxiresulta/HematologyPXI/PrintHematologyCBCReportM/'
        iframetext =
          src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
      } else {
        src =
          Address +
          '/gw/pxiresulta/HematologyPXI/PrintHematologyProtimeReportM/'
        iframetext =
          src +
          x.Request_No +
          '/' +
          x.Patient_No +
          '/' +
          x.Account_No +
          '/' +
          x.ExamType
      }
    }
  } else if (x.dept_code == 'MICROBIOLOGY') {
    if (x.site == 'C') {
      if (x.examcode == 'BAC000000068') {
        src = Address + '/gw/pxiresulta/MicrobiologyPXI/PrintBCIDReport/'
        iframetext =
          src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
      } else if (x.examcode == 'BAC000000065') {
        src = Address + '/gw/pxiresulta/MicrobiologyPXI/PrintGIReport/'
        iframetext =
          src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
      } else if (x.examcode == 'BAC000000067') {
        src = Address + '/gw/pxiresulta/MicrobiologyPXI/PrintMeningitisReport/'
        iframetext =
          src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
      } else if (x.examcode == 'BAC000000071') {
        src = Address + '/gw/pxiresulta/MicrobiologyPXI/PrintPneumoniaReport/'
        iframetext =
          src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
      } else {
        src =
          Address + '/gw/pxiresulta/MicrobiologyPXI/PrintSMicroCultureReport/'
        iframetext =
          src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
      }
    } else if (x.site == 'M') {
      if (x.ExamType == 'defaultreport') {
        src =
          Address + '/gw/pxiresulta/MicrobiologyPXI/PrintSMicroCultureReportM/'
        iframetext =
          src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
      } else if (x.ExamType == 'cultureandsensi') {
        src = Address2 + 'gw/pdf/pxi/lab-microbiology/pdf?requestno='
        iframetext =
          src +
          x.Request_No +
          '&patientno=' +
          x.Patient_No +
          '&section=MICROBIOLOGY&examtype=CNSBLD&examcode=EXAM%20CODE&testid=Culture+and+Sensitivity+Blood&site=M'
      }
    }
  } else if (x.dept_code == 'CULTURE-WORKSHEET') {
    src = Address + '/gw/pxiresulta/MicrobiologyPXI/PrintSMicroWorksheetReport/'
    iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
  } else if (x.dept_code == 'LABORATORY-SENSITIVITY') {
    src = Address + '/gw/pxiresulta/MicrobiologyPXI/PrintSMicroSensiReport/'
    iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
  } else if (x.dept_code == 'MISCELLANEOUS') {
    src = Address + '/gw/pxiresulta/MiscellaneousPXI/PrintLabMiscReport/'
    iframetext =
      src +
      x.Request_No +
      '/' +
      x.Patient_No +
      '/' +
      x.Account_No +
      '/' +
      x.ExamCode
  } else if (x.dept_code == 'SEROLOGY') {
    if (x.site == 'C') {
      src = Address + '/gw/pxiresulta/SerologyPXI/PrintSeroReport/'
      iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
    } else if (x.site == 'M') {
      if (x.ExamType == 'abscreening') {
        src = Address + '/gw/pxiresulta/SerologyPXI/PrintSeroReportABSM/'
        iframetext =
          src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
      } else {
        src = Address + '/gw/pxiresulta/SerologyPXI/PrintSeroReportM/'
        iframetext =
          src +
          x.Request_No +
          '/' +
          x.Patient_No +
          '/' +
          x.Account_No +
          '/' +
          x.ExamType
      }
    }
  } else if (x.dept_code == 'MOLECULAR') {
    src = Address + '/gw/pxiresulta/MolecularPXI/PrintMolecularReport/'
    iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
  } else if (x.dept_code == 'SARS-CoV-2') {
    src = Address + '/gw/pxiresulta/MiscellaneousPXI/PrintLabSansureReport/'
    iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
  } else if (x.dept_code == 'IMMUNOLOGY - NCOV') {
    if (x.ExamType == 'SP76' || x.ExamType == 'SP77') {
      src = Address + '/gw/pxiresulta/SpecialChemistryPXI/PrintInnovitaReport/'
      iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
    } else if (
      x.ExamType == 'SP74' ||
      x.ExamType == 'SP75' ||
      x.ExamType == 'SP81' ||
      x.ExamType == 'SP82'
    ) {
      src = Address + '/gw/pxiresulta/SpecialChemistryPXI/PrintMaglumiReport/'
      iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
    } else if (x.ExamType == 'SP79' || x.ExamType == 'SP80') {
      src = Address + '/gw/pxiresulta/SpecialChemistryPXI/PrintRBDReport/'
      iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
    } else {
      src = Address + '/gw/pxiresulta/SpecialChemistryPXI/PrintCovidFluReport/'
      iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
    }
  } else if (x.dept_code == 'MOLECULAR-PATHOLOGY') {
    if (x.ExamType == 'FILMARRAY') {
      src = Address + '/gw/pxiresulta/MicrobiologyPXI/PrintRespiratoryReport/'
      iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
    }
  } else if (x.dept_code == 'CLINICAL MICROSCOPY') {
    if (x.site == 'C') {
      if (x.ExamType == 'FEC') {
        src = Address + '/gw/pxiresulta/ClinMicPXI/PrintStoolOthersReport/'
        iframetext =
          src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
      } else if (x.ExamType == 'URI') {
        src = Address + '/gw/pxiresulta/ClinMicPXI/PrintUrineOthersReportM/'
        iframetext =
          src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
      }
    } else if (x.site == 'M') {
      src = Address + '/gw/pxiresulta/ClinMicPXI/PrintStoolOthersReportM/'
      iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
    }
  } else if (x.dept_code == 'GENEEXPERT') {
    if (x.ExamType == 'BAC') {
      src = Address + '/gw/pxiresulta/MicrobiologyPXI/PrintGeneexpertMTBReport/'
      iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
    } else {
      src = Address + '/gw/pxiresulta/MicrobiologyPXI/PrintGeneexpertHIVReport/'
      iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
    }
  } else if (x.dept_code == 'ENDOSCOPY') {
    src = Address + '/gw/pxiresulta/EndoscopyPXI/PrintEndoscopyReport/'
    iframetext =
      src +
      x.Request_No +
      '/' +
      x.Patient_No +
      '/' +
      x.Account_No +
      '/' +
      x.ExamCode +
      '/' +
      x.site
  } else if (x.dept_code == 'PULMONARY') {
    if (x.ExamType == 'ABG') {
      if (x.site == 'C') {
        src = Address + '/gw/pxiresulta/PulmonaryPXI/PrintPulmoABGReport/'
        iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + 1
      } else if (x.site == 'M') {
        src = Address + '/gw/pxiresulta/PulmonaryPXI/PrintPulmoABGReportM/'
        iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + 1
      }
    } else if (x.ExamType == 'PUL') {
      src = Address + '/gw/pxiresulta/PulmonaryPXI/PrintPulmoSpiroReport/'
      iframetext =
        src + x.Request_No + '/' + x.Patient_No + '/' + 1 + '/' + x.site
    }
  } else if (x.dept_code == 'NEUROLOGY') {
    src = Address + '/gw/pxiresulta/NeurologyPXI/PrintNeurologyReport/'
    iframetext = src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No
  } else if ([x.DEPT_CODE, x.dept_code].includes('SPECIAL IMAGING')) {
    src = Address + '/gw/pxiresulta/RadiologyPXI/PrintInfinite/'
    iframetext =
      src +
      (x.REQUEST_NO || x.request_No) +
      '/' +
      (x.PATIENT_NO || x.patient_No) +
      '/' +
      (x.ACCOUNT_NO || x.account_No) +
      '/'
  } else if (x.dept_code == 'RADIOLOGY') {
    if (x.site == 'C') {
      src = Address + '/gw/pxiresulta/RadiologyPXI/PrintRadiology/'
      iframetext =
        src + x.Request_No + '/' + x.Patient_No + '/' + x.Account_No + '/'
    } else if (x.site == 'M') {
      src = Address + '/gw/pxiresulta/RadiologyPXI/PrintPACSM/'
      iframetext =
        src +
        x.Request_No +
        '/' +
        x.Patient_No +
        '/' +
        x.Account_No +
        '/' +
        x.ExamCode
    }
  }
  if (x.ExamType == '2DE') {
    src = Address + '/gw/pxiresulta/CardiologyPXI/Print2DEchoReport/'
    iframetext =
      src +
      x.Request_No +
      '/' +
      x.Patient_No +
      '/' +
      x.Account_No +
      '/' +
      x.site
  } else if (x.ExamType == 'ECG') {
    src = Address + '/gw/pxiresulta/CardiologyPXI/PrintECGReport/'
    iframetext =
      src +
      x.Request_No +
      '/' +
      x.Patient_No +
      '/' +
      x.Account_No +
      '/' +
      x.site
  } else if (x.ExamType == 'HOL' || x.ExamType == 'ABP') {
    src = Address + '/gw/pxiresulta/CardiologyPXI/PrintCardioOthers/'
    iframetext =
      src +
      x.Request_No +
      '/' +
      x.Patient_No +
      '/' +
      x.Account_No +
      '/' +
      x.ExamType +
      '/' +
      x.site
  } else if (x.ExamType == 'TEE') {
    src = Address + '/gw/pxiresulta/CardiologyPXI/PrintCardioOthersTEE/'
    iframetext =
      src +
      x.Request_No +
      '/' +
      x.Patient_No +
      '/' +
      x.Account_No +
      '/' +
      x.ExamType +
      '/' +
      x.site
  } else if (x.ExamType == 'ADL' || x.ExamType == 'ADU') {
    src = Address + '/gw/pxiresulta/CardiologyPXI/PrintCardioDuplex/'
    iframetext =
      src +
      x.Request_No +
      '/' +
      x.Patient_No +
      '/' +
      x.Account_No +
      '/' +
      x.ExamType +
      '/' +
      x.site
  } else if (x.ExamType == 'VDL' || x.ExamType == 'VDU') {
    src = Address + '/gw/pxiresulta/CardiologyPXI/PrintCardioVDS/'
    iframetext =
      src +
      x.Request_No +
      '/' +
      x.Patient_No +
      '/' +
      x.Account_No +
      '/' +
      x.ExamType +
      '/' +
      x.site
  } else if (x.ExamType == 'CDS') {
    src = Address + '/gw/pxiresulta/CardiologyPXI/PrintCardioCarotid/'
    iframetext =
      src +
      x.Request_No +
      '/' +
      x.Patient_No +
      '/' +
      x.Account_No +
      '/' +
      x.site
  } else if (x.ExamType == 'TSE') {
    src = Address + '/gw/pxiresulta/CardiologyPXI/PrintCardioStressTest/'
    iframetext =
      src +
      x.Request_No +
      '/' +
      x.Patient_No +
      '/' +
      x.Account_No +
      '/' +
      x.ExamType +
      '/' +
      x.site
  } else if (x.ExamType == 'RDS') {
    src = Address + '/gw/pxiresulta/CardiologyPXI/PrintCardioRAD/'
    iframetext =
      src +
      x.Request_No +
      '/' +
      x.Patient_No +
      '/' +
      x.Account_No +
      '/' +
      x.ExamType +
      '/' +
      x.site
  } else if (x.ExamType == 'TRN') {
    src = Address + '/gw/pxiresulta/CardiologyPXI/PrintCardioTrans/'
    iframetext =
      src +
      x.Request_No +
      '/' +
      x.Patient_No +
      '/' +
      x.Account_No +
      '/' +
      x.ExamType +
      '/' +
      x.site
  } else if (x.ExamType == 'CYT' || x.ExamType == 'papsmear') {
    let printcyto = ''
    let dept_description

    if (x.Account_No.includes('OPDC')) {
      x['site'] = 'C'
      printcyto = 'PrintCytologyReport'
      dept_description = capitalizeFirstLetter(x.dept_description) + 'PXI/'
    } else {
      x['site'] = 'C'
      printcyto = 'PrintCytologyReport'
      dept_description = capitalizeFirstLetter(x.dept_description) + 'PXI/'
    }
    if (x.ExamType == 'papsmear') {
      x['site'] = 'M'
      printcyto = 'PrintCytologyReportM'
      dept_description = 'pathologyPXI/'
    }

    src = Address + '/gw/resultaPXItabulated/'
    iframetext =
      src +
      dept_description +
      printcyto +
      '/' +
      x.Patient_No +
      '/' +
      x.Request_No +
      '/' +
      x.site
  }

  return { src, iframetext }
}

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
export const getMedicalMallPdf = x => {
  let newUrl1 = x.ExamCode
  let iFrameUrl = ''
  const src = newUrl1

  if (newUrl1) {
    newUrl1 = newUrl1.replace('api/PrintingReport/', '').replace('/', '')
  }

  iFrameUrl =
    '/gw/Prod/pxi/' +
    newUrl1 +
    '/' +
    x.dept_code +
    '/' +
    x.Request_No +
    '/' +
    x.Patient_No +
    '/YES'

  return { src, iFrameUrl }
}

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
const getResultPDF = values => {
  const { src, iframetext } = generate(values)

  return {
    src,
    iFrameUrl: iframetext,
  }
}

export default getResultPDF
