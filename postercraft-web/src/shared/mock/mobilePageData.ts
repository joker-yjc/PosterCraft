import type { CanvasData } from '@/shared/types';

/**
 * 移动端预览示例数据
 * 手机海报尺寸 375x667
 */
export const mockMobilePageData: CanvasData = {
  "version": "1.0",
  "canvas": {
    "width": 375,
    "height": 667,
    "background": "#ffffff",
    "preset": "phone-poster"
  },
  "elements": [
    {
      "id": "bg-1",
      "type": "image",
      "name": "背景图",
      "position": {
        "x": 0,
        "y": 0
      },
      "size": {
        "width": 375,
        "height": 300
      },
      "rotation": 0,
      "opacity": 1,
      "visible": true,
      "locked": false,
      "zIndex": 0,
      "src": "https://images.unsplash.com/photo-1557683316-973673baf926?w=800&q=80",
      "fit": "cover",
      "isBackground": true,
      "backgroundSize": "cover"
    },
    {
      "id": "text-1",
      "type": "text",
      "name": "活动标题",
      "position": {
        "x": 30,
        "y": 50
      },
      "size": {
        "width": 315,
        "height": 60
      },
      "rotation": 0,
      "opacity": 1,
      "visible": true,
      "locked": false,
      "zIndex": 1,
      "content": "新春特惠活动",
      "font": {
        "family": "PingFang SC",
        "size": 32,
        "color": "#ffffff",
        "bold": true,
        "italic": false,
        "underline": false,
        "align": "center",
        "lineHeight": 1.5,
        "letterSpacing": 0,
        "direction": "horizontal"
      }
    },
    {
      "id": "text-2",
      "type": "text",
      "name": "活动描述",
      "position": {
        "x": 30,
        "y": 120
      },
      "size": {
        "width": 315,
        "height": 40
      },
      "rotation": 0,
      "opacity": 1,
      "visible": true,
      "locked": false,
      "zIndex": 2,
      "content": "全场5折起 限时三天",
      "font": {
        "family": "PingFang SC",
        "size": 16,
        "color": "#ffffff",
        "bold": false,
        "italic": false,
        "underline": false,
        "align": "center",
        "lineHeight": 1.5,
        "letterSpacing": 2,
        "direction": "horizontal"
      }
    },
    {
      "id": "form-bg",
      "type": "image",
      "name": "表单背景",
      "position": {
        "x": 15,
        "y": 200
      },
      "size": {
        "width": 345,
        "height": 400
      },
      "rotation": 0,
      "opacity": 0.95,
      "visible": true,
      "locked": false,
      "zIndex": 3,
      "src": "data:image/svg+xml,%3Csvg xmlns=\"http://www.w3.org/2000/svg\"%3E%3Crect width=\"100%25\" height=\"100%25\" fill=\"%23ffffff\" rx=\"12\"/%3E%3C/svg%3E",
      "fit": "fill"
    },
    {
      "id": "text-3",
      "type": "text",
      "name": "表单标题",
      "position": {
        "x": 30,
        "y": 220
      },
      "size": {
        "width": 315,
        "height": 30
      },
      "rotation": 0,
      "opacity": 1,
      "visible": true,
      "locked": false,
      "zIndex": 4,
      "content": "立即报名参与活动",
      "font": {
        "family": "PingFang SC",
        "size": 20,
        "color": "#333333",
        "bold": true,
        "italic": false,
        "underline": false,
        "align": "center",
        "lineHeight": 1.5,
        "letterSpacing": 0,
        "direction": "horizontal"
      }
    },
    {
      "id": "input-1",
      "type": "form-input",
      "name": "姓名",
      "position": {
        "x": 30,
        "y": 270
      },
      "size": {
        "width": 315,
        "height": 44
      },
      "rotation": 0,
      "opacity": 1,
      "visible": true,
      "locked": false,
      "zIndex": 5,
      "fieldName": "name",
      "inputType": "text",
      "placeholder": "请输入您的姓名",
      "required": true,
      "style": {
        "borderColor": "#d9d9d9",
        "borderRadius": 8,
        "backgroundColor": "#f5f5f5",
        "textColor": "#333333",
        "placeholderColor": "#999999",
        "fontSize": 14
      }
    },
    {
      "id": "input-2",
      "type": "form-input",
      "name": "手机号",
      "position": {
        "x": 29,
        "y": 338
      },
      "size": {
        "width": 315,
        "height": 44
      },
      "rotation": 0,
      "opacity": 1,
      "visible": true,
      "locked": false,
      "zIndex": 6,
      "fieldName": "phone",
      "inputType": "phone",
      "placeholder": "请输入手机号",
      "required": true,
      "style": {
        "borderColor": "#d9d9d9",
        "borderRadius": 8,
        "backgroundColor": "#f5f5f5",
        "textColor": "#333333",
        "placeholderColor": "#999999",
        "fontSize": 14
      }
    },
    {
      "id": "select-1",
      "type": "form-select",
      "name": "所在城市",
      "position": {
        "x": 30,
        "y": 405
      },
      "size": {
        "width": 315,
        "height": 44
      },
      "rotation": 0,
      "opacity": 1,
      "visible": true,
      "locked": false,
      "zIndex": 7,
      "fieldName": "city",
      "placeholder": "请选择所在城市",
      "options": [
        {
          "label": "北京",
          "value": "beijing"
        },
        {
          "label": "上海",
          "value": "shanghai"
        },
        {
          "label": "广州",
          "value": "guangzhou"
        },
        {
          "label": "深圳",
          "value": "shenzhen"
        },
        {
          "label": "杭州",
          "value": "hangzhou"
        }
      ],
      "required": true,
      "dataSource": {
        "type": "manual",
        "manualOptions": [
          {
            "label": "北京",
            "value": "beijing"
          },
          {
            "label": "上海",
            "value": "shanghai"
          },
          {
            "label": "广州",
            "value": "guangzhou"
          },
          {
            "label": "深圳",
            "value": "shenzhen"
          },
          {
            "label": "杭州",
            "value": "hangzhou"
          }
        ]
      },
      "style": {
        "borderColor": "#d9d9d9",
        "borderRadius": 8,
        "backgroundColor": "#f5f5f5",
        "textColor": "#333333",
        "placeholderColor": "#999999"
      }
    },
    {
      "id": "checkbox-1",
      "type": "form-checkbox",
      "name": "感兴趣的产品",
      "position": {
        "x": 32,
        "y": 471
      },
      "size": {
        "width": 315,
        "height": 41
      },
      "rotation": 0,
      "opacity": 1,
      "visible": true,
      "locked": false,
      "zIndex": 8,
      "fieldName": "interests",
      "options": [
        {
          "label": "服装",
          "value": "clothing"
        },
        {
          "label": "数码",
          "value": "digital"
        },
        {
          "label": "美妆",
          "value": "beauty"
        },
        {
          "label": "家居",
          "value": "home"
        }
      ],
      "required": false,
      "layout": "horizontal",
      "dataSource": {
        "type": "manual",
        "manualOptions": [
          {
            "label": "服装",
            "value": "clothing"
          },
          {
            "label": "数码",
            "value": "digital"
          },
          {
            "label": "美妆",
            "value": "beauty"
          },
          {
            "label": "家居",
            "value": "home"
          }
        ]
      },
      "style": {
        "textColor": "#333333",
        "activeColor": "#1890ff",
        "fontSize": 14
      }
    },
    {
      "id": "submit-btn-1",
      "type": "submit-button",
      "name": "提交按钮",
      "position": {
        "x": 32,
        "y": 535
      },
      "size": {
        "width": 315,
        "height": 48
      },
      "rotation": 0,
      "opacity": 1,
      "visible": true,
      "locked": false,
      "zIndex": 9,
      "text": "立即报名",
      "style": {
        "backgroundColor": "#1890ff",
        "textColor": "#ffffff",
        "borderRadius": 24,
        "fontSize": 16
      },
      "successMessage": "报名成功！我们会尽快与您联系"
    }
  ]
}