import { Tab, TabList } from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import { useStyles } from "./HomeSubHeader.style";

interface HomeSubHeaderProps {
  selectedTab?: string;
  onSelectTab?: (tab: string) => void;
}

const HomeSubHeader = ({
  onSelectTab,
  selectedTab = 'trending',
}: HomeSubHeaderProps) => {
  const { t } = useTranslation();
  const classes = useStyles();

  return (
    <div className={classes.subHeader}>
      <TabList className={classes.tablist} selectedValue={selectedTab} onTabSelect={(_, data) => onSelectTab?.(data.value as string)}>
        <Tab value='/home/trending'>{t('page.home.tab.trending')}</Tab>
        <Tab value='/home/following'>{t('auth.following')}</Tab>
        <Tab value='/home/search'>{t('page.home.tab.search')}</Tab>
      </TabList>
    </div>
  )
}

export default HomeSubHeader;