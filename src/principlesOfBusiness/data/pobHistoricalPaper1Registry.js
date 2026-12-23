import {buildPobArchiveRecord} from "./pobArchiveCatalog";
import * as source00 from "./pobHistorical2002MjP1AuthoredKey";
import * as source01 from "./pobHistorical2003MjP1AuthoredKey";
import * as source02 from "./pobHistorical2004MjP1AuthoredKey";
import * as source03 from "./pobHistorical2005MjP1AuthoredKey";
import * as source04 from "./pobHistorical2006MjP1AuthoredKey";
import * as source05 from "./pobHistorical2007MjP1AuthoredKey";
import * as source06 from "./pobHistorical2008MjP1AuthoredKey";
import * as source07 from "./pobHistorical2011MjP1AuthoredKey";
import * as source08 from "./pobHistorical2012MjP1AuthoredKey";
import * as source09 from "./pobHistorical2014MjP1AuthoredKey";
import * as source10 from "./pobHistorical2015MjP1AuthoredKey";
import * as source11 from "./pobHistorical2016MjP1AuthoredKey";
import * as source12 from "./pobHistorical2017MjP1AuthoredKey";
import * as source13 from "./pobHistorical2018MjP1AuthoredKey";
import * as source14 from "./pobHistorical2020JanP1AuthoredKey";
import * as source15 from "./pobHistorical2020MjP1AuthoredKey";
import * as source16 from "./pobHistorical2021MjP1AuthoredKey";
import * as source17 from "./pobHistorical2022JanP1AuthoredKey";
import * as source18 from "./pobHistorical2023JanP1AuthoredKey";
import * as source19 from "./pobHistorical2024MjP1AuthoredKey";

const declarations=Object.freeze([
  ["POB-P1-2002-MJ",source00],
  ["POB-P1-2003-MJ",source01],
  ["POB-P1-2004-MJ",source02],
  ["POB-P1-2005-MJ",source03],
  ["POB-P1-2006-MJ",source04],
  ["POB-P1-2007-MJ",source05],
  ["POB-P1-2008-MJ",source06],
  ["POB-P1-2011-MJ",source07],
  ["POB-P1-2012-MJ",source08],
  ["POB-P1-2014-MJ",source09],
  ["POB-P1-2015-MJ",source10],
  ["POB-P1-2016-MJ",source11],
  ["POB-P1-2017-MJ",source12],
  ["POB-P1-2018-MJ",source13],
  ["POB-P1-2020-JAN",source14],
  ["POB-P1-2020-MJ",source15],
  ["POB-P1-2021-MJ",source16],
  ["POB-P1-2022-JAN",source17],
  ["POB-P1-2023-JAN",source18],
  ["POB-P1-2024-MJ",source19],
]);
export const POB_HISTORICAL_PAPER1_BANKS=Object.freeze(declarations.map(buildPobArchiveRecord));
