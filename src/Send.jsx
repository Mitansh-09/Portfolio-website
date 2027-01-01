import { Theme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral/built';
import { Button } from '@astryxdesign/core/Button';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-neutral/theme.css';

export default function Send({busy, label}) {
  return <Theme theme={neutralTheme}>
    <Button type="submit" label={busy?'Sending…':label} isDisabled={busy} />
  </Theme>;
}
