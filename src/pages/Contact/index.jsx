import { useEffect, useRef, useState } from "react";
import { portrait } from "../../components/Art";
import Icon from "../../components/Icon";

const channels = ["微信", "GitHub", "小红书"];

export default function Contact() {
  const [result, setResult] = useState({});
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy(channel) {
    const account = document.getElementById("account-" + channel);
    let ok = false;
    try {
      await navigator.clipboard.writeText(account.textContent);
      ok = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(account);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      if (ok) selection.removeAllRanges();
    }
    setResult({ channel, ok });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setResult({}), 2200);
  }

  return (
    <div className="page split contact">
      <div className="face">{portrait}</div>
      <div>
        <h1 tabIndex={-1}>联系我</h1>
        <small>以下均为示例账号</small>
        <dl>
          {channels.map((key) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>
                <span id={"account-" + key}>zhangsan</span>
                <button className="icon" aria-label={"复制" + key + "账号"} onClick={() => copy(key)}>
                  <Icon name={result.channel === key && result.ok ? "done" : "copy"} />
                </button>
              </dd>
            </div>
          ))}
        </dl>
        <div className="feedback" role="status">
          {result.channel && (result.ok ? result.channel + "账号已复制" : "请手动复制选中的账号")}
        </div>
      </div>
    </div>
  );
}
