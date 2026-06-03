import React, { useState, useEffect, useMemo } from 'react';
import {
  Search, Plus, X, Trash2, Copy, Star, ChevronDown, ChevronRight,
  Flame, Edit3, Leaf, TrendingUp, Target, MoreVertical, Database,
  Upload, Download, RotateCcw, Check, AlertCircle, User, Calculator,
  Activity,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip,
} from 'recharts';

// ═══════════════════════════════════════════════════════════════
// 📊 SEED DATABASE — 44 USDA FoodData Central foods
// ═══════════════════════════════════════════════════════════════

const SEED_FOODS = [
  {"id":"potato","name":"Potato","category":"grain","icon":{"type":"emoji","value":"🥔"},"emoji":"🥔","descriptor":"Raw, White","servings":[{"name":"1 medium potato","qty":150.0,"unit":"g","type":"default"},{"name":"small","qty":170,"unit":"g","type":"small"},{"name":"medium","qty":213,"unit":"g","type":"medium"},{"name":"large","qty":369,"unit":"g","type":"large"}],"per100":{"kcal":77.0,"protein":1.7,"carbs":17.5,"fiber":1.8,"sugars":0.9,"fat":0.1,"satFat":0.0,"mufa":0.0,"pufa":0.1,"omega3":0.0,"omega6":0.1,"sodium":6.0,"potassium":421.0,"calcium":12.0,"iron":0.3,"magnesium":23.0,"zinc":0.3,"phosphorus":57.0,"selenium":0.4,"vitA":0.0,"vitC":19.7,"vitD":0.0,"vitE":0.0,"vitK":2.0,"vitB1":0.08,"vitB2":0.03,"vitB3":1.04,"vitB6":0.3,"folate":16.0,"vitB12":0.0,"choline":12.0,"iodine":1.0,"his":40.8,"ile":66.3,"leu":98.6,"lys":110.5,"met":32.3,"phe":79.9,"thr":64.6,"trp":23.8,"val":102.0},"source":"USDA FoodData Central"},
  {"id":"sweet_potato","name":"Sweet potato","category":"grain","icon":{"type":"emoji","value":"🍠"},"emoji":"🍠","descriptor":"Raw","servings":[{"name":"raw, small","qty":100.0,"unit":"g","type":"default"},{"name":"small","qty":60,"unit":"g","type":"small"},{"name":"medium","qty":130,"unit":"g","type":"medium"},{"name":"large","qty":180,"unit":"g","type":"large"}],"per100":{"kcal":86.0,"protein":1.6,"carbs":20.1,"fiber":3.0,"sugars":4.2,"fat":0.1,"satFat":0.0,"mufa":0.0,"pufa":0.1,"omega3":0.0,"omega6":0.1,"sodium":55.0,"potassium":337.0,"calcium":30.0,"iron":0.6,"magnesium":25.0,"zinc":0.3,"phosphorus":47.0,"selenium":0.6,"vitA":961.0,"vitC":8.8,"vitD":0.0,"vitE":0.26,"vitK":1.9,"vitB1":0.08,"vitB2":0.06,"vitB3":0.56,"vitB6":0.28,"folate":11.0,"vitB12":0.0,"choline":12.0,"iodine":1.0,"his":38.4,"ile":62.4,"leu":92.8,"lys":104.0,"met":30.4,"phe":75.2,"thr":60.8,"trp":22.4,"val":96.0},"source":"USDA FoodData Central"},
  {"id":"brown_rice","name":"Brown rice","category":"grain","icon":{"type":"emoji","value":"🍚"},"emoji":"🍚","descriptor":"Cooked","servings":[{"name":"cooked, ~1/2 cup dry equivalent","qty":150.0,"unit":"g","type":"default"}],"per100":{"kcal":111.0,"protein":2.6,"carbs":23.0,"fiber":1.8,"sugars":0.7,"fat":0.9,"satFat":0.2,"mufa":0.3,"pufa":0.3,"omega3":0.0,"omega6":0.3,"sodium":4.0,"potassium":84.0,"calcium":10.0,"iron":0.4,"magnesium":43.0,"zinc":0.6,"phosphorus":162.0,"selenium":15.1,"vitA":0.0,"vitC":0.0,"vitD":0.0,"vitE":0.11,"vitK":0.7,"vitB1":0.05,"vitB2":0.01,"vitB3":1.5,"vitB6":0.15,"folate":4.0,"vitB12":0.0,"choline":6.0,"iodine":2.0,"his":59.8,"ile":109.2,"leu":218.4,"lys":91.0,"met":57.2,"phe":137.8,"thr":93.6,"trp":33.8,"val":156.0},"source":"USDA FoodData Central"},
  {"id":"sushi_rice","name":"Sushi rice","category":"grain","icon":{"type":"emoji","value":"🍣"},"emoji":"🍣","descriptor":"Cooked, white rice","servings":[{"name":"cooked, standard sushi rice portion","qty":100.0,"unit":"g","type":"default"}],"per100":{"kcal":130.0,"protein":2.7,"carbs":28.2,"fiber":0.4,"sugars":0.0,"fat":0.3,"satFat":0.1,"mufa":0.1,"pufa":0.1,"omega3":0.0,"omega6":0.1,"sodium":4.0,"potassium":28.0,"calcium":6.0,"iron":0.2,"magnesium":12.0,"zinc":0.4,"phosphorus":57.0,"selenium":15.1,"vitA":0.0,"vitC":0.0,"vitD":0.0,"vitE":0.0,"vitK":0.0,"vitB1":0.01,"vitB2":0.01,"vitB3":0.2,"vitB6":0.05,"folate":1.0,"vitB12":0.0,"choline":3.0,"iodine":1.5,"his":62.1,"ile":113.4,"leu":226.8,"lys":94.5,"met":59.4,"phe":143.1,"thr":97.2,"trp":35.1,"val":162.0},"source":"USDA FoodData Central"},
  {"id":"seasoned_sushi_rice","name":"Seasoned sushi rice","category":"grain","icon":{"type":"emoji","value":"🍣"},"emoji":"🍣","descriptor":"Cooked, with vinegar, sugar, salt","servings":[{"name":"cooked, seasoned","qty":100.0,"unit":"g","type":"default"}],"per100":{"kcal":142.0,"protein":2.7,"carbs":29.5,"fiber":0.4,"sugars":1.5,"fat":0.3,"satFat":0.1,"mufa":0.1,"pufa":0.1,"omega3":0.0,"omega6":0.1,"sodium":280.0,"potassium":28.0,"calcium":6.0,"iron":0.2,"magnesium":12.0,"zinc":0.4,"phosphorus":57.0,"selenium":15.1,"vitA":0.0,"vitC":0.0,"vitD":0.0,"vitE":0.0,"vitK":0.0,"vitB1":0.01,"vitB2":0.01,"vitB3":0.2,"vitB6":0.05,"folate":1.0,"vitB12":0.0,"choline":3.0,"iodine":15.0,"his":62.1,"ile":113.4,"leu":226.8,"lys":94.5,"met":59.4,"phe":143.1,"thr":97.2,"trp":35.1,"val":162.0},"source":"USDA FoodData Central"},
  {"id":"gnocchi","name":"Gnocchi","category":"grain","icon":{"type":"emoji","value":"🥟"},"emoji":"🥟","descriptor":"Boiled, potato-based","servings":[{"name":"cooked","qty":150.0,"unit":"g","type":"default"}],"per100":{"kcal":71.0,"protein":1.5,"carbs":15.8,"fiber":1.0,"sugars":0.5,"fat":0.2,"satFat":0.0,"mufa":0.0,"pufa":0.1,"omega3":0.0,"omega6":0.1,"sodium":5.0,"potassium":180.0,"calcium":12.0,"iron":0.3,"magnesium":10.0,"zinc":0.2,"phosphorus":30.0,"selenium":0.4,"vitA":0.0,"vitC":3.0,"vitD":0.0,"vitE":0.0,"vitK":0.3,"vitB1":0.06,"vitB2":0.02,"vitB3":0.7,"vitB6":0.1,"folate":8.0,"vitB12":0.0,"choline":8.0,"iodine":5.0,"his":34.5,"ile":52.5,"leu":106.5,"lys":33.0,"met":25.5,"phe":75.0,"thr":42.0,"trp":18.0,"val":64.5},"source":"USDA FoodData Central"},
  {"id":"white_bread","name":"White bread","category":"grain","icon":{"type":"emoji","value":"🍞"},"emoji":"🍞","descriptor":"Refined grain","servings":[{"name":"2 slices","qty":50.0,"unit":"g","type":"default"}],"per100":{"kcal":265.0,"protein":9.0,"carbs":49.4,"fiber":2.7,"sugars":4.8,"fat":3.6,"satFat":0.8,"mufa":0.8,"pufa":1.5,"omega3":0.0,"omega6":1.5,"sodium":487.0,"potassium":107.0,"calcium":190.0,"iron":4.0,"magnesium":23.0,"zinc":0.7,"phosphorus":95.0,"selenium":26.0,"vitA":0.0,"vitC":0.0,"vitD":0.0,"vitE":0.0,"vitK":0.0,"vitB1":0.5,"vitB2":0.3,"vitB3":5.0,"vitB6":0.06,"folate":145.0,"vitB12":0.0,"choline":10.0,"iodine":10.0,"his":207.0,"ile":315.0,"leu":639.0,"lys":198.0,"met":153.0,"phe":450.0,"thr":252.0,"trp":108.0,"val":387.0},"source":"USDA FoodData Central"},
  {"id":"bagel","name":"Bagel","category":"grain","icon":{"type":"emoji","value":"🥯"},"emoji":"🥯","descriptor":"Enriched, plain","servings":[{"name":"1 bagel","qty":85.0,"unit":"g","type":"default"}],"per100":{"kcal":265.0,"protein":9.5,"carbs":51.0,"fiber":2.1,"sugars":6.0,"fat":1.5,"satFat":0.3,"mufa":0.3,"pufa":0.6,"omega3":0.0,"omega6":0.6,"sodium":400.0,"potassium":90.0,"calcium":107.0,"iron":4.8,"magnesium":21.0,"zinc":0.6,"phosphorus":90.0,"selenium":25.0,"vitA":0.0,"vitC":0.0,"vitD":0.0,"vitE":0.0,"vitK":0.0,"vitB1":0.5,"vitB2":0.3,"vitB3":4.0,"vitB6":0.04,"folate":140.0,"vitB12":0.0,"choline":8.0,"iodine":10.0,"his":218.5,"ile":332.5,"leu":674.5,"lys":209.0,"met":161.5,"phe":475.0,"thr":266.0,"trp":114.0,"val":408.5},"source":"USDA FoodData Central"},
  {"id":"lettuce","name":"Lettuce","category":"vegetable","icon":{"type":"emoji","value":"🥬"},"emoji":"🥬","descriptor":"Raw, iceberg","servings":[{"name":"small bowl","qty":100.0,"unit":"g","type":"default"}],"per100":{"kcal":15.0,"protein":1.2,"carbs":2.9,"fiber":0.6,"sugars":0.6,"fat":0.2,"satFat":0.0,"mufa":0.0,"pufa":0.1,"omega3":0.0,"omega6":0.1,"sodium":16.0,"potassium":141.0,"calcium":18.0,"iron":0.4,"magnesium":7.0,"zinc":0.2,"phosphorus":20.0,"selenium":0.4,"vitA":7.0,"vitC":2.8,"vitD":0.0,"vitE":0.0,"vitK":24.8,"vitB1":0.04,"vitB2":0.03,"vitB3":0.2,"vitB6":0.05,"folate":29.0,"vitB12":0.0,"choline":3.0,"iodine":1.0,"his":25.2,"ile":45.6,"leu":67.2,"lys":67.2,"met":16.8,"phe":45.6,"thr":45.6,"trp":14.4,"val":60.0},"source":"USDA FoodData Central"},
  {"id":"carrot","name":"Carrot","category":"vegetable","icon":{"type":"emoji","value":"🥕"},"emoji":"🥕","descriptor":"Raw","servings":[{"name":"1 medium carrot","qty":100.0,"unit":"g","type":"default"}],"per100":{"kcal":41.0,"protein":0.9,"carbs":10.0,"fiber":2.8,"sugars":4.7,"fat":0.2,"satFat":0.0,"mufa":0.0,"pufa":0.1,"omega3":0.0,"omega6":0.1,"sodium":69.0,"potassium":320.0,"calcium":33.0,"iron":0.3,"magnesium":12.0,"zinc":0.2,"phosphorus":35.0,"selenium":0.1,"vitA":835.0,"vitC":5.5,"vitD":0.0,"vitE":0.66,"vitK":13.2,"vitB1":0.07,"vitB2":0.06,"vitB3":0.98,"vitB6":0.14,"folate":19.0,"vitB12":0.0,"choline":8.6,"iodine":1.5,"his":18.9,"ile":34.2,"leu":50.4,"lys":50.4,"met":12.6,"phe":34.2,"thr":34.2,"trp":10.8,"val":45.0},"source":"USDA FoodData Central"},
  {"id":"onion","name":"Onion","category":"vegetable","icon":{"type":"emoji","value":"🧅"},"emoji":"🧅","descriptor":"Raw, yellow","servings":[{"name":"1 medium onion","qty":100.0,"unit":"g","type":"default"}],"per100":{"kcal":40.0,"protein":1.1,"carbs":9.3,"fiber":1.7,"sugars":4.2,"fat":0.1,"satFat":0.0,"mufa":0.0,"pufa":0.0,"omega3":0.0,"omega6":0.0,"sodium":4.0,"potassium":146.0,"calcium":23.0,"iron":0.2,"magnesium":10.0,"zinc":0.2,"phosphorus":29.0,"selenium":0.5,"vitA":0.0,"vitC":7.4,"vitD":0.0,"vitE":0.0,"vitK":0.4,"vitB1":0.05,"vitB2":0.03,"vitB3":0.2,"vitB6":0.12,"folate":19.0,"vitB12":0.0,"choline":6.1,"iodine":1.0,"his":23.1,"ile":41.8,"leu":61.6,"lys":61.6,"met":15.4,"phe":41.8,"thr":41.8,"trp":13.2,"val":55.0},"source":"USDA FoodData Central"},
  {"id":"green_pepper","name":"Green pepper","category":"vegetable","icon":{"type":"svg","value":"<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 3 C10.5 3 10 4 10 5 L9 5.5 C8.5 5.7 8 6.2 8 7 L8 7.5\" fill=\"none\" stroke=\"#3a7a2e\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><ellipse cx=\"12\" cy=\"14\" rx=\"6\" ry=\"7\" fill=\"#5cb84a\"/><path d=\"M9 9 C10 11 9 14 10 17 M14 9 C13 12 14 15 13 18\" fill=\"none\" stroke=\"#3a7a2e\" stroke-width=\"0.6\" opacity=\"0.6\"/><ellipse cx=\"10\" cy=\"11\" rx=\"1.5\" ry=\"2.5\" fill=\"#7dd565\" opacity=\"0.5\"/></svg>"},"emoji":"🫑","descriptor":"Raw, sweet","servings":[{"name":"1 medium pepper","qty":120.0,"unit":"g","type":"default"}],"per100":{"kcal":30.0,"protein":1.0,"carbs":7.0,"fiber":2.2,"sugars":2.0,"fat":0.3,"satFat":0.0,"mufa":0.0,"pufa":0.2,"omega3":0.0,"omega6":0.2,"sodium":2.0,"potassium":211.0,"calcium":10.0,"iron":0.3,"magnesium":12.0,"zinc":0.2,"phosphorus":26.0,"selenium":0.2,"vitA":66.0,"vitC":80.4,"vitD":0.0,"vitE":0.37,"vitK":19.7,"vitB1":0.07,"vitB2":0.04,"vitB3":0.5,"vitB6":0.22,"folate":30.0,"vitB12":0.0,"choline":5.4,"iodine":1.5,"his":21.0,"ile":38.0,"leu":56.0,"lys":56.0,"met":14.0,"phe":38.0,"thr":38.0,"trp":12.0,"val":50.0},"source":"USDA FoodData Central"},
  {"id":"red_pepper","name":"Red pepper","category":"vegetable","icon":{"type":"svg","value":"<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 3 C10.5 3 10 4 10 5 L9 5.5 C8.5 5.7 8 6.2 8 7 L8 7.5\" fill=\"none\" stroke=\"#3a7a2e\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><ellipse cx=\"12\" cy=\"14\" rx=\"6\" ry=\"7\" fill=\"#d63c2f\"/><path d=\"M9 9 C10 11 9 14 10 17 M14 9 C13 12 14 15 13 18\" fill=\"none\" stroke=\"#a02218\" stroke-width=\"0.6\" opacity=\"0.5\"/><ellipse cx=\"10\" cy=\"11\" rx=\"1.5\" ry=\"2.5\" fill=\"#f25a4a\" opacity=\"0.5\"/></svg>"},"emoji":"🌶️","descriptor":"Raw, sweet","servings":[{"name":"1 medium pepper","qty":120.0,"unit":"g","type":"default"}],"per100":{"kcal":37.0,"protein":1.2,"carbs":8.9,"fiber":2.6,"sugars":4.2,"fat":0.4,"satFat":0.0,"mufa":0.1,"pufa":0.2,"omega3":0.0,"omega6":0.2,"sodium":3.0,"potassium":211.0,"calcium":7.0,"iron":0.4,"magnesium":12.0,"zinc":0.3,"phosphorus":26.0,"selenium":0.2,"vitA":284.0,"vitC":127.7,"vitD":0.0,"vitE":1.58,"vitK":4.8,"vitB1":0.05,"vitB2":0.07,"vitB3":0.9,"vitB6":0.29,"folate":46.0,"vitB12":0.0,"choline":5.9,"iodine":1.5,"his":25.2,"ile":45.6,"leu":67.2,"lys":67.2,"met":16.8,"phe":45.6,"thr":45.6,"trp":14.4,"val":60.0},"source":"USDA FoodData Central"},
  {"id":"garlic","name":"Garlic","category":"vegetable","icon":{"type":"emoji","value":"🧄"},"emoji":"🧄","descriptor":"Raw","servings":[{"name":"1 clove, minced","qty":5.0,"unit":"g","type":"default"}],"per100":{"kcal":149.0,"protein":6.4,"carbs":33.1,"fiber":2.1,"sugars":1.0,"fat":0.5,"satFat":0.1,"mufa":0.0,"pufa":0.3,"omega3":0.0,"omega6":0.3,"sodium":17.0,"potassium":401.0,"calcium":181.0,"iron":1.7,"magnesium":25.0,"zinc":1.16,"phosphorus":153.0,"selenium":14.2,"vitA":0.0,"vitC":31.2,"vitD":0.0,"vitE":0.08,"vitK":1.7,"vitB1":0.2,"vitB2":0.11,"vitB3":0.7,"vitB6":1.24,"folate":3.0,"vitB12":0.0,"choline":24.0,"iodine":3.0,"his":134.4,"ile":243.2,"leu":358.4,"lys":358.4,"met":89.6,"phe":243.2,"thr":243.2,"trp":76.8,"val":320.0},"source":"USDA FoodData Central"},
  {"id":"cherries","name":"Cherries","category":"fruit","icon":{"type":"emoji","value":"🍒"},"emoji":"🍒","descriptor":"Raw, sweet","servings":[{"name":"approximately 17-20 cherries","qty":100.0,"unit":"g","type":"default"},{"name":"1 cherry","qty":8,"unit":"g","type":"piece"},{"name":"handful","qty":80,"unit":"g","type":"handful"},{"name":"1 cup","qty":154,"unit":"g","type":"cup"}],"per100":{"kcal":63.0,"protein":1.1,"carbs":16.0,"fiber":2.1,"sugars":12.8,"fat":0.2,"satFat":0.0,"mufa":0.1,"pufa":0.1,"omega3":0.0,"omega6":0.1,"sodium":2.0,"potassium":222.0,"calcium":13.0,"iron":0.4,"magnesium":11.0,"zinc":0.1,"phosphorus":21.0,"selenium":0.1,"vitA":64.0,"vitC":7.0,"vitD":0.0,"vitE":0.07,"vitK":2.1,"vitB1":0.05,"vitB2":0.04,"vitB3":0.2,"vitB6":0.07,"folate":4.0,"vitB12":0.0,"choline":7.3,"iodine":0.5,"his":22.0,"ile":30.8,"leu":38.5,"lys":41.8,"met":13.2,"phe":35.2,"thr":28.6,"trp":8.8,"val":33.0},"source":"USDA FoodData Central"},
  {"id":"watermelon","name":"Watermelon","category":"fruit","icon":{"type":"emoji","value":"🍉"},"emoji":"🍉","descriptor":"Raw","servings":[{"name":"1 cup diced","qty":150.0,"unit":"g","type":"default"},{"name":"slice","qty":280,"unit":"g","type":"slice"},{"name":"1 cup","qty":152,"unit":"g","type":"cup"},{"name":"small portion","qty":150,"unit":"g","type":"small"}],"per100":{"kcal":30.0,"protein":0.6,"carbs":7.6,"fiber":0.4,"sugars":6.2,"fat":0.2,"satFat":0.0,"mufa":0.0,"pufa":0.1,"omega3":0.0,"omega6":0.1,"sodium":1.0,"potassium":112.0,"calcium":7.0,"iron":0.2,"magnesium":10.0,"zinc":0.1,"phosphorus":11.0,"selenium":0.4,"vitA":28.0,"vitC":8.1,"vitD":0.0,"vitE":0.05,"vitK":0.1,"vitB1":0.03,"vitB2":0.02,"vitB3":0.3,"vitB6":0.05,"folate":3.0,"vitB12":0.0,"choline":4.1,"iodine":0.5,"his":12.0,"ile":16.8,"leu":21.0,"lys":22.8,"met":7.2,"phe":19.2,"thr":15.6,"trp":4.8,"val":18.0},"source":"USDA FoodData Central"},
  {"id":"melon","name":"Melon","category":"fruit","icon":{"type":"emoji","value":"🍈"},"emoji":"🍈","descriptor":"Raw, cantaloupe","servings":[{"name":"1 cup diced","qty":150.0,"unit":"g","type":"default"},{"name":"slice","qty":200,"unit":"g","type":"slice"},{"name":"1 cup","qty":160,"unit":"g","type":"cup"},{"name":"small portion","qty":150,"unit":"g","type":"small"}],"per100":{"kcal":34.0,"protein":0.8,"carbs":8.2,"fiber":0.9,"sugars":7.9,"fat":0.2,"satFat":0.0,"mufa":0.0,"pufa":0.1,"omega3":0.0,"omega6":0.1,"sodium":12.0,"potassium":267.0,"calcium":9.0,"iron":0.2,"magnesium":12.0,"zinc":0.2,"phosphorus":19.0,"selenium":0.4,"vitA":169.0,"vitC":36.7,"vitD":0.0,"vitE":0.05,"vitK":2.7,"vitB1":0.04,"vitB2":0.02,"vitB3":0.7,"vitB6":0.07,"folate":21.0,"vitB12":0.0,"choline":7.6,"iodine":0.5,"his":16.0,"ile":22.4,"leu":28.0,"lys":30.4,"met":9.6,"phe":25.6,"thr":20.8,"trp":6.4,"val":24.0},"source":"USDA FoodData Central"},
  {"id":"mandarin","name":"Mandarin","category":"fruit","icon":{"type":"emoji","value":"🍊"},"emoji":"🍊","descriptor":"Raw","servings":[{"name":"1 small mandarin","qty":100.0,"unit":"g","type":"default"},{"name":"small","qty":76,"unit":"g","type":"small"},{"name":"medium","qty":88,"unit":"g","type":"medium"},{"name":"large","qty":120,"unit":"g","type":"large"}],"per100":{"kcal":47.0,"protein":0.7,"carbs":12.0,"fiber":1.8,"sugars":9.3,"fat":0.3,"satFat":0.0,"mufa":0.1,"pufa":0.1,"omega3":0.0,"omega6":0.1,"sodium":2.0,"potassium":166.0,"calcium":12.0,"iron":0.1,"magnesium":12.0,"zinc":0.1,"phosphorus":20.0,"selenium":1.0,"vitA":34.0,"vitC":26.7,"vitD":0.0,"vitE":0.2,"vitK":0.2,"vitB1":0.09,"vitB2":0.03,"vitB3":0.3,"vitB6":0.08,"folate":34.0,"vitB12":0.0,"choline":8.0,"iodine":1.0,"his":14.0,"ile":19.6,"leu":24.5,"lys":26.6,"met":8.4,"phe":22.4,"thr":18.2,"trp":5.6,"val":21.0},"source":"USDA FoodData Central"},
  {"id":"chicken_breast","name":"Chicken breast","category":"animal","icon":{"type":"emoji","value":"🍗"},"emoji":"🍗","descriptor":"Cooked, roasted","servings":[{"name":"1 large breast","qty":150.0,"unit":"g","type":"default"}],"per100":{"kcal":165.0,"protein":31.0,"carbs":0.0,"fiber":0.0,"sugars":0.0,"fat":3.6,"satFat":1.0,"mufa":1.4,"pufa":0.7,"omega3":0.0,"omega6":0.7,"sodium":74.0,"potassium":256.0,"calcium":11.0,"iron":0.9,"magnesium":29.0,"zinc":0.9,"phosphorus":200.0,"selenium":27.6,"vitA":0.0,"vitC":0.0,"vitD":3.0,"vitE":0.0,"vitK":0.0,"vitB1":0.07,"vitB2":0.12,"vitB3":10.3,"vitB6":0.9,"folate":3.0,"vitB12":0.3,"choline":87.0,"iodine":7.0,"his":1178.0,"ile":1550.0,"leu":2604.0,"lys":2759.0,"met":868.0,"phe":1302.0,"thr":1395.0,"trp":403.0,"val":1643.0},"source":"USDA FoodData Central"},
  {"id":"pork_loin","name":"Pork loin","category":"animal","icon":{"type":"emoji","value":"🥓"},"emoji":"🥓","descriptor":"Cooked, roasted, lean","servings":[{"name":"1 chop or steak","qty":150.0,"unit":"g","type":"default"}],"per100":{"kcal":242.0,"protein":27.3,"carbs":0.0,"fiber":0.0,"sugars":0.0,"fat":13.7,"satFat":5.0,"mufa":6.3,"pufa":1.2,"omega3":0.0,"omega6":1.2,"sodium":59.0,"potassium":382.0,"calcium":7.0,"iron":0.9,"magnesium":26.0,"zinc":2.4,"phosphorus":220.0,"selenium":36.3,"vitA":0.0,"vitC":0.0,"vitD":3.0,"vitE":0.0,"vitK":0.0,"vitB1":0.54,"vitB2":0.22,"vitB3":6.8,"vitB6":0.51,"folate":2.0,"vitB12":0.7,"choline":95.0,"iodine":3.0,"his":1064.7,"ile":1337.7,"leu":2184.0,"lys":2402.4,"met":791.7,"phe":1119.3,"thr":1283.1,"trp":354.9,"val":1446.9},"source":"USDA FoodData Central"},
  {"id":"pork_cheeks","name":"Pork cheeks","category":"animal","icon":{"type":"emoji","value":"🍖"},"emoji":"🍖","descriptor":"Carilleras, Braised/Cooked","servings":[{"name":"1 portion braised","qty":150.0,"unit":"g","type":"default"}],"per100":{"kcal":155.0,"protein":23.5,"carbs":0.0,"fiber":0.0,"sugars":0.0,"fat":6.5,"satFat":2.2,"mufa":2.8,"pufa":0.8,"omega3":0.0,"omega6":0.8,"sodium":70.0,"potassium":365.0,"calcium":8.0,"iron":1.8,"magnesium":28.0,"zinc":2.9,"phosphorus":235.0,"selenium":38.0,"vitA":0.0,"vitC":0.0,"vitD":2.5,"vitE":0.0,"vitK":0.0,"vitB1":0.42,"vitB2":0.28,"vitB3":5.8,"vitB6":0.45,"folate":8.0,"vitB12":1.2,"choline":110.0,"iodine":3.0,"his":916.5,"ile":1151.5,"leu":1880.0,"lys":2068.0,"met":681.5,"phe":963.5,"thr":1104.5,"trp":305.5,"val":1245.5},"source":"USDA FoodData Central"},
  {"id":"sea_bass","name":"Sea bass","category":"animal","icon":{"type":"emoji","value":"🐟"},"emoji":"🐟","descriptor":"Cooked, baked","servings":[{"name":"1 fillet","qty":150.0,"unit":"g","type":"default"}],"per100":{"kcal":125.0,"protein":24.0,"carbs":0.0,"fiber":0.0,"sugars":0.0,"fat":2.7,"satFat":0.6,"mufa":0.5,"pufa":0.9,"omega3":0.3,"omega6":0.3,"sodium":88.0,"potassium":282.0,"calcium":16.0,"iron":1.0,"magnesium":32.0,"zinc":0.5,"phosphorus":194.0,"selenium":36.6,"vitA":35.0,"vitC":0.0,"vitD":5.0,"vitE":0.0,"vitK":0.0,"vitB1":0.07,"vitB2":0.08,"vitB3":1.6,"vitB6":0.17,"folate":10.0,"vitB12":1.5,"choline":104.0,"iodine":24.0,"his":624.0,"ile":1080.0,"leu":1896.0,"lys":2112.0,"met":720.0,"phe":912.0,"thr":1032.0,"trp":264.0,"val":1200.0},"source":"USDA FoodData Central"},
  {"id":"salmon","name":"Salmon","category":"animal","icon":{"type":"emoji","value":"🍣"},"emoji":"🍣","descriptor":"Baked, no added salt","servings":[{"name":"1 medium fillet","qty":150.0,"unit":"g","type":"default"}],"per100":{"kcal":206.0,"protein":22.5,"carbs":0.0,"fiber":0.0,"sugars":0.0,"fat":13.0,"satFat":2.9,"mufa":4.8,"pufa":3.2,"omega3":2.0,"omega6":1.0,"sodium":66.0,"potassium":383.0,"calcium":13.0,"iron":0.8,"magnesium":29.0,"zinc":0.7,"phosphorus":214.0,"selenium":36.5,"vitA":26.0,"vitC":0.0,"vitD":15.0,"vitE":0.0,"vitK":0.0,"vitB1":0.24,"vitB2":0.15,"vitB3":7.8,"vitB6":0.9,"folate":14.0,"vitB12":3.2,"choline":76.0,"iodine":14.0,"his":630.0,"ile":1057.5,"leu":1822.5,"lys":2047.5,"met":675.0,"phe":877.5,"thr":990.0,"trp":247.5,"val":1170.0},"source":"USDA FoodData Central"},
  {"id":"smoked_salmon","name":"Smoked salmon","category":"animal","icon":{"type":"emoji","value":"🐟"},"emoji":"🐟","descriptor":"Cured, smoked","servings":[{"name":"2 slices","qty":50.0,"unit":"g","type":"default"}],"per100":{"kcal":142.0,"protein":25.4,"carbs":0.0,"fiber":0.0,"sugars":0.0,"fat":5.9,"satFat":1.3,"mufa":2.0,"pufa":1.5,"omega3":1.5,"omega6":0.5,"sodium":665.0,"potassium":272.0,"calcium":7.0,"iron":0.8,"magnesium":30.0,"zinc":0.8,"phosphorus":240.0,"selenium":36.5,"vitA":45.0,"vitC":0.0,"vitD":14.3,"vitE":0.0,"vitK":0.0,"vitB1":0.2,"vitB2":0.15,"vitB3":8.5,"vitB6":0.6,"folate":11.0,"vitB12":3.2,"choline":76.0,"iodine":10.0,"his":711.2,"ile":1193.8,"leu":2057.4,"lys":2311.4,"met":762.0,"phe":990.6,"thr":1117.6,"trp":279.4,"val":1320.8},"source":"USDA FoodData Central"},
  {"id":"canned_tuna","name":"Canned tuna","category":"animal","icon":{"type":"emoji","value":"🥫"},"emoji":"🥫","descriptor":"In water, drained","servings":[{"name":"1 can, drained","qty":100.0,"unit":"g","type":"default"}],"per100":{"kcal":96.0,"protein":21.5,"carbs":0.0,"fiber":0.0,"sugars":0.0,"fat":0.7,"satFat":0.2,"mufa":0.1,"pufa":0.2,"omega3":0.25,"omega6":0.1,"sodium":301.0,"potassium":285.0,"calcium":12.0,"iron":1.3,"magnesium":30.0,"zinc":0.8,"phosphorus":210.0,"selenium":81.6,"vitA":20.0,"vitC":0.0,"vitD":5.0,"vitE":0.0,"vitK":0.0,"vitB1":0.04,"vitB2":0.09,"vitB3":8.5,"vitB6":0.9,"folate":2.0,"vitB12":2.4,"choline":64.0,"iodine":10.0,"his":602.0,"ile":1010.5,"leu":1741.5,"lys":1956.5,"met":645.0,"phe":838.5,"thr":946.0,"trp":236.5,"val":1118.0},"source":"USDA FoodData Central"},
  {"id":"lentils","name":"Lentils","category":"legume","icon":{"type":"svg","value":"<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><ellipse cx=\"12\" cy=\"12\" rx=\"6.5\" ry=\"8\" fill=\"#c4a87a\" transform=\"rotate(-15 12 12)\"/><path d=\"M9 7 Q12 12 9 17\" fill=\"none\" stroke=\"#8a7048\" stroke-width=\"1.2\" stroke-linecap=\"round\" transform=\"rotate(-15 12 12)\"/><ellipse cx=\"10\" cy=\"9\" rx=\"1.5\" ry=\"2\" fill=\"#d9c39b\" opacity=\"0.6\" transform=\"rotate(-15 12 12)\"/></svg>"},"emoji":"🫘","descriptor":"Cooked, boiled","servings":[{"name":"cooked, ~1/2 cup","qty":150.0,"unit":"g","type":"default"}],"per100":{"kcal":116.0,"protein":9.0,"carbs":20.1,"fiber":7.6,"sugars":1.3,"fat":0.4,"satFat":0.1,"mufa":0.1,"pufa":0.2,"omega3":0.1,"omega6":0.1,"sodium":2.0,"potassium":369.0,"calcium":19.0,"iron":3.3,"magnesium":36.0,"zinc":1.27,"phosphorus":281.0,"selenium":6.3,"vitA":1.0,"vitC":1.5,"vitD":0.0,"vitE":0.08,"vitK":4.0,"vitB1":0.16,"vitB2":0.07,"vitB3":1.5,"vitB6":0.17,"folate":181.0,"vitB12":0.0,"choline":24.0,"iodine":2.0,"his":252.0,"ile":387.0,"leu":648.0,"lys":621.0,"met":72.0,"phe":441.0,"thr":315.0,"trp":81.0,"val":441.0},"source":"USDA FoodData Central"},
  {"id":"roasted_edamame","name":"Roasted edamame","category":"legume","icon":{"type":"svg","value":"<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><ellipse cx=\"12\" cy=\"12\" rx=\"6.5\" ry=\"8\" fill=\"#c4a87a\" transform=\"rotate(-15 12 12)\"/><path d=\"M9 7 Q12 12 9 17\" fill=\"none\" stroke=\"#8a7048\" stroke-width=\"1.2\" stroke-linecap=\"round\" transform=\"rotate(-15 12 12)\"/><ellipse cx=\"10\" cy=\"9\" rx=\"1.5\" ry=\"2\" fill=\"#d9c39b\" opacity=\"0.6\" transform=\"rotate(-15 12 12)\"/></svg>"},"emoji":"🫛","descriptor":"Roasted soybeans, unsalted","servings":[{"name":"handful, roasted","qty":50.0,"unit":"g","type":"default"}],"per100":{"kcal":190.0,"protein":16.0,"carbs":6.4,"fiber":5.2,"sugars":0.4,"fat":9.4,"satFat":1.3,"mufa":2.1,"pufa":4.6,"omega3":0.6,"omega6":4.0,"sodium":1.0,"potassium":540.0,"calcium":111.0,"iron":2.7,"magnesium":65.0,"zinc":1.52,"phosphorus":194.0,"selenium":1.5,"vitA":1.0,"vitC":0.1,"vitD":0.0,"vitE":0.4,"vitK":29.3,"vitB1":0.25,"vitB2":0.15,"vitB3":0.8,"vitB6":0.12,"folate":311.0,"vitB12":0.0,"choline":55.0,"iodine":1.5,"his":432.0,"ile":784.0,"leu":1280.0,"lys":1024.0,"met":208.0,"phe":848.0,"thr":624.0,"trp":224.0,"val":800.0},"source":"USDA FoodData Central"},
  {"id":"sunflower_seeds","name":"Sunflower seeds","category":"nut","icon":{"type":"emoji","value":"🌻"},"emoji":"🌻","descriptor":"Raw, hulled","servings":[{"name":"2 tbsp","qty":25.0,"unit":"g","type":"default"}],"per100":{"kcal":584.0,"protein":20.0,"carbs":20.0,"fiber":8.6,"sugars":2.6,"fat":51.5,"satFat":4.7,"mufa":18.5,"pufa":23.0,"omega3":0.1,"omega6":23.0,"sodium":9.0,"potassium":645.0,"calcium":78.0,"iron":5.5,"magnesium":325.0,"zinc":5.0,"phosphorus":660.0,"selenium":53.0,"vitA":0.0,"vitC":8.7,"vitD":0.0,"vitE":35.17,"vitK":34.3,"vitB1":1.47,"vitB2":0.46,"vitB3":8.34,"vitB6":1.34,"folate":227.0,"vitB12":0.0,"choline":55.0,"iodine":1.0,"his":500.0,"ile":900.0,"leu":1280.0,"lys":900.0,"met":480.0,"phe":1120.0,"thr":880.0,"trp":340.0,"val":1260.0},"source":"USDA FoodData Central"},
  {"id":"pumpkin_seeds","name":"Pumpkin seeds","category":"nut","icon":{"type":"emoji","value":"🎃"},"emoji":"🎃","descriptor":"Raw, hulled","servings":[{"name":"2 tbsp","qty":25.0,"unit":"g","type":"default"}],"per100":{"kcal":446.0,"protein":18.5,"carbs":4.7,"fiber":1.7,"sugars":0.5,"fat":42.0,"satFat":7.6,"mufa":13.8,"pufa":11.9,"omega3":0.2,"omega6":11.9,"sodium":7.0,"potassium":809.0,"calcium":46.0,"iron":8.8,"magnesium":550.0,"zinc":7.99,"phosphorus":1233.0,"selenium":3.3,"vitA":0.0,"vitC":0.1,"vitD":0.0,"vitE":1.5,"vitK":1.1,"vitB1":0.27,"vitB2":0.17,"vitB3":1.5,"vitB6":0.14,"folate":58.0,"vitB12":0.0,"choline":48.0,"iodine":1.0,"his":481.0,"ile":777.0,"leu":1480.0,"lys":758.5,"met":370.0,"phe":1054.5,"thr":610.5,"trp":351.5,"val":962.0},"source":"USDA FoodData Central"},
  {"id":"cashews","name":"Cashews","category":"nut","icon":{"type":"emoji","value":"🥜"},"emoji":"🥜","descriptor":"Raw","servings":[{"name":"23 nuts","qty":30.0,"unit":"g","type":"default"}],"per100":{"kcal":553.0,"protein":18.2,"carbs":30.2,"fiber":3.3,"sugars":5.9,"fat":43.9,"satFat":7.8,"mufa":23.8,"pufa":7.8,"omega3":0.1,"omega6":7.8,"sodium":12.0,"potassium":660.0,"calcium":37.0,"iron":6.2,"magnesium":292.0,"zinc":5.78,"phosphorus":593.0,"selenium":21.0,"vitA":0.0,"vitC":0.3,"vitD":0.0,"vitE":0.9,"vitK":34.4,"vitB1":0.42,"vitB2":0.06,"vitB3":1.0,"vitB6":0.42,"folate":25.0,"vitB12":0.0,"choline":39.0,"iodine":1.5,"his":491.4,"ile":728.0,"leu":1274.0,"lys":637.0,"met":218.4,"phe":928.2,"thr":564.2,"trp":218.4,"val":891.8},"source":"USDA FoodData Central"},
  {"id":"almonds","name":"Almonds","category":"nut","icon":{"type":"emoji","value":"🌰"},"emoji":"🌰","descriptor":"Raw","servings":[{"name":"23 almonds","qty":23.0,"unit":"g","type":"default"}],"per100":{"kcal":579.0,"protein":21.2,"carbs":21.6,"fiber":12.5,"sugars":4.4,"fat":49.9,"satFat":3.7,"mufa":30.9,"pufa":12.3,"omega3":0.0,"omega6":12.3,"sodium":1.0,"potassium":705.0,"calcium":264.0,"iron":3.7,"magnesium":270.0,"zinc":2.52,"phosphorus":481.0,"selenium":4.1,"vitA":0.0,"vitC":0.0,"vitD":0.0,"vitE":25.63,"vitK":0.0,"vitB1":0.2,"vitB2":1.14,"vitB3":3.6,"vitB6":0.14,"folate":44.0,"vitB12":0.0,"choline":52.0,"iodine":2.0,"his":572.4,"ile":848.0,"leu":1484.0,"lys":742.0,"met":254.4,"phe":1081.2,"thr":657.2,"trp":254.4,"val":1038.8},"source":"USDA FoodData Central"},
  {"id":"parmesan","name":"Parmesan","category":"dairy","icon":{"type":"emoji","value":"🧀"},"emoji":"🧀","descriptor":"Hard, aged","servings":[{"name":"3 tbsp grated","qty":30.0,"unit":"g","type":"default"}],"per100":{"kcal":431.0,"protein":37.9,"carbs":3.2,"fiber":0.0,"sugars":0.2,"fat":29.0,"satFat":18.6,"mufa":7.8,"pufa":0.9,"omega3":0.0,"omega6":0.7,"sodium":454.0,"potassium":107.0,"calcium":1099.0,"iron":0.7,"magnesium":44.0,"zinc":3.98,"phosphorus":697.0,"selenium":11.7,"vitA":240.0,"vitC":0.0,"vitD":1.9,"vitE":0.0,"vitK":2.4,"vitB1":0.04,"vitB2":0.39,"vitB3":0.1,"vitB6":0.04,"folate":18.0,"vitB12":1.3,"choline":15.0,"iodine":38.0,"his":1364.4,"ile":2084.5,"leu":3448.9,"lys":3297.3,"met":947.5,"phe":1895.0,"thr":1326.5,"trp":492.7,"val":2349.8},"source":"USDA FoodData Central"},
  {"id":"aged_sheep_cheese","name":"Aged sheep cheese","category":"dairy","icon":{"type":"emoji","value":"🧀"},"emoji":"🧀","descriptor":"Feta","servings":[{"name":"crumbled, 2 tbsp","qty":30.0,"unit":"g","type":"default"}],"per100":{"kcal":265.0,"protein":14.2,"carbs":3.7,"fiber":0.0,"sugars":1.0,"fat":21.3,"satFat":15.3,"mufa":3.5,"pufa":0.8,"omega3":0.0,"omega6":0.6,"sodium":1116.0,"potassium":62.0,"calcium":493.0,"iron":0.7,"magnesium":19.0,"zinc":2.21,"phosphorus":337.0,"selenium":7.8,"vitA":99.0,"vitC":0.0,"vitD":0.2,"vitE":0.0,"vitK":0.6,"vitB1":0.04,"vitB2":0.39,"vitB3":0.2,"vitB6":0.05,"folate":9.0,"vitB12":0.9,"choline":9.6,"iodine":35.0,"his":511.2,"ile":781.0,"leu":1292.2,"lys":1235.4,"met":355.0,"phe":710.0,"thr":497.0,"trp":184.6,"val":880.4},"source":"USDA FoodData Central"},
  {"id":"aged_goat_cheese","name":"Aged goat cheese","category":"dairy","icon":{"type":"emoji","value":"🧀"},"emoji":"🧀","descriptor":"Soft mold-ripened","servings":[{"name":"2 tbsp","qty":30.0,"unit":"g","type":"default"}],"per100":{"kcal":364.0,"protein":21.0,"carbs":2.3,"fiber":0.0,"sugars":0.1,"fat":29.0,"satFat":20.6,"mufa":5.9,"pufa":1.3,"omega3":0.0,"omega6":1.0,"sodium":505.0,"potassium":271.0,"calcium":400.0,"iron":2.3,"magnesium":34.0,"zinc":3.76,"phosphorus":390.0,"selenium":4.7,"vitA":184.0,"vitC":0.0,"vitD":0.6,"vitE":0.0,"vitK":0.2,"vitB1":0.04,"vitB2":0.58,"vitB3":0.2,"vitB6":0.09,"folate":10.0,"vitB12":1.3,"choline":18.0,"iodine":30.0,"his":672.0,"ile":1050.0,"leu":1806.0,"lys":1680.0,"met":504.0,"phe":987.0,"thr":798.0,"trp":294.0,"val":1260.0},"source":"USDA FoodData Central"},
  {"id":"arrabbiata_sauce","name":"Arrabbiata sauce","category":"processed","icon":{"type":"emoji","value":"🍅"},"emoji":"🍅","descriptor":"Canned tomato-based","servings":[{"name":"scoop","qty":100.0,"unit":"g","type":"default"}],"per100":{"kcal":37.0,"protein":1.6,"carbs":6.0,"fiber":1.2,"sugars":3.5,"fat":1.5,"satFat":0.2,"mufa":1.0,"pufa":0.2,"omega3":0.0,"omega6":0.2,"sodium":586.0,"potassium":360.0,"calcium":24.0,"iron":0.6,"magnesium":17.0,"zinc":0.2,"phosphorus":33.0,"selenium":0.8,"vitA":32.0,"vitC":2.5,"vitD":0.0,"vitE":0.2,"vitK":8.0,"vitB1":0.04,"vitB2":0.03,"vitB3":0.5,"vitB6":0.08,"folate":10.0,"vitB12":0.0,"choline":7.0,"iodine":2.0,"his":33.6,"ile":60.8,"leu":89.6,"lys":89.6,"met":22.4,"phe":60.8,"thr":60.8,"trp":19.2,"val":80.0},"source":"USDA FoodData Central"},
  {"id":"soy_sauce","name":"Soy sauce","category":"processed","icon":{"type":"emoji","value":"🥢"},"emoji":"🥢","descriptor":"Condiment, salty","servings":[{"name":"1 tbsp","qty":15.0,"unit":"ml","type":"default"}],"per100":{"kcal":61.0,"protein":9.7,"carbs":4.9,"fiber":0.0,"sugars":0.5,"fat":0.6,"satFat":0.1,"mufa":0.1,"pufa":0.3,"omega3":0.0,"omega6":0.3,"sodium":5586.0,"potassium":201.0,"calcium":102.0,"iron":0.8,"magnesium":80.0,"zinc":0.9,"phosphorus":184.0,"selenium":9.0,"vitA":0.0,"vitC":0.0,"vitD":0.0,"vitE":0.0,"vitK":0.0,"vitB1":0.09,"vitB2":0.23,"vitB3":1.6,"vitB6":0.04,"folate":0.0,"vitB12":0.0,"choline":0.0,"iodine":10.0,"his":271.6,"ile":407.4,"leu":679.0,"lys":582.0,"met":126.1,"phe":485.0,"thr":368.6,"trp":116.4,"val":504.4},"source":"USDA FoodData Central"},
  {"id":"chorizo","name":"Chorizo","category":"processed","icon":{"type":"emoji","value":"🌭"},"emoji":"🌭","descriptor":"Basque cured sausage","servings":[{"name":"1 slice","qty":50.0,"unit":"g","type":"default"}],"per100":{"kcal":455.0,"protein":20.0,"carbs":1.0,"fiber":0.0,"sugars":0.0,"fat":41.0,"satFat":15.0,"mufa":19.0,"pufa":3.0,"omega3":0.0,"omega6":3.0,"sodium":1100.0,"potassium":390.0,"calcium":20.0,"iron":2.5,"magnesium":23.0,"zinc":2.5,"phosphorus":200.0,"selenium":22.0,"vitA":0.0,"vitC":0.0,"vitD":0.3,"vitE":0.0,"vitK":0.0,"vitB1":0.4,"vitB2":0.15,"vitB3":4.5,"vitB6":0.29,"folate":1.0,"vitB12":1.2,"choline":95.0,"iodine":12.0,"his":780.0,"ile":980.0,"leu":1600.0,"lys":1760.0,"met":580.0,"phe":820.0,"thr":940.0,"trp":260.0,"val":1060.0},"source":"USDA FoodData Central"},
  {"id":"txistorra","name":"Txistorra","category":"processed","icon":{"type":"emoji","value":"🌭"},"emoji":"🌭","descriptor":"Basque cured sausage, milder","servings":[{"name":"1 slice","qty":50.0,"unit":"g","type":"default"}],"per100":{"kcal":350.0,"protein":13.0,"carbs":3.0,"fiber":0.0,"sugars":0.5,"fat":30.0,"satFat":11.0,"mufa":14.0,"pufa":2.0,"omega3":0.0,"omega6":2.0,"sodium":850.0,"potassium":280.0,"calcium":15.0,"iron":1.5,"magnesium":20.0,"zinc":2.0,"phosphorus":180.0,"selenium":15.0,"vitA":0.0,"vitC":0.0,"vitD":0.2,"vitE":0.0,"vitK":0.0,"vitB1":0.3,"vitB2":0.12,"vitB3":3.0,"vitB6":0.22,"folate":1.0,"vitB12":0.8,"choline":70.0,"iodine":12.0,"his":507.0,"ile":637.0,"leu":1040.0,"lys":1144.0,"met":377.0,"phe":533.0,"thr":611.0,"trp":169.0,"val":689.0},"source":"USDA FoodData Central"},
  {"id":"nori_seaweed","name":"Nori seaweed","category":"seaweed","icon":{"type":"emoji","value":"🌿"},"emoji":"🌿","descriptor":"Seaweed, dried sheet","servings":[{"name":"1 sheet","qty":2.5,"unit":"g","type":"default"}],"per100":{"kcal":188.0,"protein":33.3,"carbs":35.4,"fiber":6.2,"sugars":0.8,"fat":3.7,"satFat":0.6,"mufa":0.5,"pufa":2.0,"omega3":0.5,"omega6":1.5,"sodium":4800.0,"potassium":1500.0,"calcium":430.0,"iron":8.8,"magnesium":144.0,"zinc":1.23,"phosphorus":380.0,"selenium":67.0,"vitA":900.0,"vitC":3.6,"vitD":0.0,"vitE":5.2,"vitK":66.0,"vitB1":0.06,"vitB2":0.4,"vitB3":1.5,"vitB6":0.31,"folate":210.0,"vitB12":63.6,"choline":34.0,"iodine":232.0,"his":732.6,"ile":1565.1,"leu":2664.0,"lys":1998.0,"met":932.4,"phe":1764.9,"thr":1764.9,"trp":599.4,"val":2331.0},"source":"USDA FoodData Central"},
  {"id":"wakame_seaweed","name":"Wakame seaweed","category":"seaweed","icon":{"type":"emoji","value":"🌿"},"emoji":"🌿","descriptor":"Seaweed, dried","servings":[{"name":"in soup, rehydrated to ~15g","qty":5.0,"unit":"g","type":"default"}],"per100":{"kcal":140.0,"protein":13.3,"carbs":24.3,"fiber":3.6,"sugars":0.6,"fat":2.2,"satFat":0.4,"mufa":0.3,"pufa":1.2,"omega3":0.4,"omega6":0.8,"sodium":2100.0,"potassium":1080.0,"calcium":150.0,"iron":3.7,"magnesium":107.0,"zinc":0.26,"phosphorus":130.0,"selenium":2.1,"vitA":20.0,"vitC":3.0,"vitD":0.0,"vitE":0.91,"vitK":66.0,"vitB1":0.03,"vitB2":0.15,"vitB3":0.5,"vitB6":0.14,"folate":110.0,"vitB12":0.8,"choline":20.0,"iodine":42.0,"his":292.6,"ile":625.1,"leu":1064.0,"lys":798.0,"met":372.4,"phe":704.9,"thr":704.9,"trp":239.4,"val":931.0},"source":"USDA FoodData Central"},
  {"id":"olive_oil","name":"Olive oil","category":"fat","icon":{"type":"svg","value":"<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10.5\" y=\"2\" width=\"3\" height=\"3\" fill=\"#4a3a28\" rx=\"0.3\"/><path d=\"M10.5 5 L10.5 7 Q10.5 7.5 10 8 L9 9 Q8 10 8 11.5 L8 20 Q8 21.5 9.5 21.5 L14.5 21.5 Q16 21.5 16 20 L16 11.5 Q16 10 15 9 L14 8 Q13.5 7.5 13.5 7 L13.5 5 Z\" fill=\"#a8c860\" stroke=\"#5a7028\" stroke-width=\"0.8\"/><rect x=\"9\" y=\"13\" width=\"6\" height=\"3.5\" fill=\"#e8e8e8\" opacity=\"0.85\" rx=\"0.4\"/><text x=\"12\" y=\"15.8\" text-anchor=\"middle\" font-size=\"2.2\" fill=\"#4a3a28\" font-family=\"serif\" font-weight=\"bold\">OIL</text><ellipse cx=\"10\" cy=\"11\" rx=\"0.6\" ry=\"2\" fill=\"#cde890\" opacity=\"0.5\"/></svg>"},"emoji":"🫒","descriptor":"Extra virgin, cold pressed","servings":[{"name":"1 tbsp, ~15ml","qty":14.0,"unit":"g","type":"default"}],"per100":{"kcal":884.0,"protein":0.0,"carbs":0.0,"fiber":0.0,"sugars":0.0,"fat":100.0,"satFat":13.8,"mufa":73.0,"pufa":10.5,"omega3":0.8,"omega6":9.8,"sodium":2.0,"potassium":1.0,"calcium":1.0,"iron":0.56,"magnesium":0.0,"zinc":0.0,"phosphorus":0.0,"selenium":0.0,"vitA":0.0,"vitC":0.0,"vitD":0.0,"vitE":14.35,"vitK":60.2,"vitB1":0.0,"vitB2":0.0,"vitB3":0.0,"vitB6":0.0,"folate":0.0,"vitB12":0.0,"choline":0.3,"iodine":0.0,"his":0.0,"ile":0.0,"leu":0.0,"lys":0.0,"met":0.0,"phe":0.0,"thr":0.0,"trp":0.0,"val":0.0},"source":"USDA FoodData Central"},
  {"id":"cornstarch","name":"Cornstarch","category":"grain","icon":{"type":"emoji","value":"🌽"},"emoji":"🌽","descriptor":"Maicena, almidón de maíz","servings":[{"name":"1 tbsp","qty":8.0,"unit":"g","type":"default"}],"per100":{"kcal":381.0,"protein":0.3,"carbs":91.3,"fiber":0.9,"sugars":0.0,"fat":0.1,"satFat":0.0,"mufa":0.0,"pufa":0.0,"omega3":0.0,"omega6":0.0,"sodium":9.0,"potassium":3.0,"calcium":2.0,"iron":0.47,"magnesium":3.0,"zinc":0.06,"phosphorus":13.0,"selenium":2.8,"vitA":0.0,"vitC":0.0,"vitD":0.0,"vitE":0.0,"vitK":0.0,"vitB1":0.0,"vitB2":0.0,"vitB3":0.0,"vitB6":0.0,"folate":0.0,"vitB12":0.0,"choline":0.4,"iodine":0.5,"his":6.9,"ile":12.6,"leu":25.2,"lys":10.5,"met":6.6,"phe":15.9,"thr":10.8,"trp":3.9,"val":18.0},"source":"USDA FoodData Central"},
  {"id":"wheat_flour","name":"Wheat flour","category":"grain","icon":{"type":"emoji","value":"🌾"},"emoji":"🌾","descriptor":"Harina blanca de trigo, todo uso, enriquecida","servings":[{"name":"~1/4 cup","qty":30.0,"unit":"g","type":"default"}],"per100":{"kcal":364.0,"protein":10.3,"carbs":76.3,"fiber":2.7,"sugars":0.3,"fat":1.0,"satFat":0.2,"mufa":0.1,"pufa":0.4,"omega3":0.03,"omega6":0.4,"sodium":2.0,"potassium":107.0,"calcium":15.0,"iron":4.64,"magnesium":22.0,"zinc":0.7,"phosphorus":108.0,"selenium":33.9,"vitA":0.0,"vitC":0.0,"vitD":0.0,"vitE":0.06,"vitK":0.3,"vitB1":0.79,"vitB2":0.49,"vitB3":5.9,"vitB6":0.04,"folate":183.0,"vitB12":0.0,"choline":10.4,"iodine":10.0,"his":236.9,"ile":360.5,"leu":731.3,"lys":226.6,"met":175.1,"phe":515.0,"thr":288.4,"trp":123.6,"val":442.9},"source":"USDA FoodData Central"},
  {"id":"iodized_salt","name":"Iodized salt","category":"seasoning","icon":{"type":"emoji","value":"🧂"},"emoji":"🧂","descriptor":"Sal yodada de mesa","servings":[{"name":"1/4 tsp, una pizca generosa","qty":1.5,"unit":"g","type":"default"}],"per100":{"kcal":0.0,"protein":0.0,"carbs":0.0,"fiber":0.0,"sugars":0.0,"fat":0.0,"satFat":0.0,"mufa":0.0,"pufa":0.0,"omega3":0.0,"omega6":0.0,"sodium":38758.0,"potassium":8.0,"calcium":24.0,"iron":0.33,"magnesium":1.0,"zinc":0.1,"phosphorus":0.0,"selenium":0.1,"iodine":4400.0,"vitA":0.0,"vitC":0.0,"vitD":0.0,"vitE":0.0,"vitK":0.0,"vitB1":0.0,"vitB2":0.0,"vitB3":0.0,"vitB6":0.0,"folate":0.0,"vitB12":0.0,"choline":0.0,"his":0.0,"ile":0.0,"leu":0.0,"lys":0.0,"met":0.0,"phe":0.0,"thr":0.0,"trp":0.0,"val":0.0},"source":"USDA FoodData Central"},
  {"id":"pain_au_chocolat","name":"Pain au chocolat","category":"grain","icon":{"type":"emoji","value":"🥐"},"emoji":"🥐","descriptor":"chocolatine, butter laminated pastry with chocolate","servings":[{"name":"1 piece (~60g)","qty":60,"unit":"g","type":"default"},{"name":"small","qty":50,"unit":"g","type":"small"},{"name":"large","qty":80,"unit":"g","type":"large"}],"per100":{"kcal":416,"protein":5.5,"carbs":50.4,"fiber":2.8,"sugars":12.0,"fat":21.5,"satFat":13.0,"mufa":5.5,"pufa":1.2,"omega3":0.1,"omega6":1.1,"sodium":380,"potassium":120,"calcium":38,"iron":2.1,"magnesium":15,"zinc":0.7,"phosphorus":75,"selenium":18,"iodine":4,"vitA":130,"vitC":0,"vitD":0.3,"vitE":0.5,"vitK":4,"vitB1":0.25,"vitB2":0.2,"vitB3":2.4,"vitB6":0.05,"folate":65,"vitB12":0.2,"choline":25,"his":126.5,"ile":192.5,"leu":390.5,"lys":121.0,"met":93.5,"phe":275.0,"thr":154.0,"trp":66.0,"val":236.5},"source":"USDA / fatsecret 416 kcal entry"},
  {"id":"croissant","name":"Croissant","category":"grain","icon":{"type":"emoji","value":"🥐"},"emoji":"🥐","descriptor":"butter croissant","servings":[{"name":"1 medium (~57g)","qty":57,"unit":"g","type":"default"},{"name":"small (~30g)","qty":30,"unit":"g","type":"small"},{"name":"large (~80g)","qty":80,"unit":"g","type":"large"}],"per100":{"kcal":406,"protein":8.2,"carbs":45.8,"fiber":2.6,"sugars":11.3,"fat":21.0,"satFat":11.6,"mufa":5.6,"pufa":1.1,"omega3":0.1,"omega6":1.0,"sodium":467,"potassium":118,"calcium":37,"iron":2.0,"magnesium":13,"zinc":0.6,"phosphorus":90,"selenium":27,"iodine":4,"vitA":150,"vitC":0.1,"vitD":0.4,"vitE":0.6,"vitK":4.2,"vitB1":0.41,"vitB2":0.27,"vitB3":2.4,"vitB6":0.05,"folate":60,"vitB12":0.15,"choline":25,"his":188.6,"ile":287.0,"leu":582.2,"lys":180.4,"met":139.4,"phe":410.0,"thr":229.6,"trp":98.4,"val":352.6},"source":"USDA FDC 174987"},
  {"id":"chocolate_palmier","name":"Chocolate palmier","category":"grain","icon":{"type":"emoji","value":"🍪"},"emoji":"🍪","descriptor":"palmera de chocolate, puff pastry with chocolate coating","servings":[{"name":"1 small (~30g)","qty":30,"unit":"g","type":"small"},{"name":"1 medium (~60g)","qty":60,"unit":"g","type":"default"},{"name":"1 large (~100g)","qty":100,"unit":"g","type":"large"}],"per100":{"kcal":530,"protein":5.5,"carbs":55.0,"fiber":2.0,"sugars":28.0,"fat":32.0,"satFat":18.0,"mufa":8.0,"pufa":2.0,"omega3":0.1,"omega6":1.8,"sodium":220,"potassium":150,"calcium":40,"iron":1.8,"magnesium":25,"zinc":0.8,"phosphorus":90,"selenium":8,"iodine":3,"vitA":70,"vitC":0,"vitD":0.2,"vitE":0.6,"vitK":3,"vitB1":0.15,"vitB2":0.15,"vitB3":1.5,"vitB6":0.03,"folate":30,"vitB12":0.1,"choline":20,"his":126.5,"ile":192.5,"leu":390.5,"lys":121.0,"met":93.5,"phe":275.0,"thr":154.0,"trp":66.0,"val":236.5},"source":"Industry avg (Los Sánchez / Forrelli palmeras + chocolate coating)"},
  {"id":"pork_tenderloin","name":"Pork tenderloin","category":"animal","icon":{"type":"emoji","value":"🥩"},"emoji":"🥩","descriptor":"lean tenderloin, raw","servings":[{"name":"150g · 1 portion","qty":150,"unit":"g","type":"default"},{"name":"small (100g)","qty":100,"unit":"g","type":"small"},{"name":"large (200g)","qty":200,"unit":"g","type":"large"}],"per100":{"kcal":120,"protein":21.6,"carbs":0,"fiber":0,"sugars":0,"fat":3.4,"satFat":1.17,"mufa":1.36,"pufa":0.59,"omega3":0.02,"omega6":0.5,"sodium":53,"potassium":399,"calcium":5,"iron":0.98,"magnesium":27,"zinc":1.9,"phosphorus":247,"selenium":33.4,"iodine":3,"vitA":0,"vitC":0,"vitD":0.2,"vitE":0.22,"vitK":0,"vitB1":1.0,"vitB2":0.34,"vitB3":6.7,"vitB6":0.78,"folate":0,"vitB12":0.51,"choline":81,"his":842.4,"ile":1058.4,"leu":1728.0,"lys":1900.8,"met":626.4,"phe":885.6,"thr":1015.2,"trp":280.8,"val":1144.8},"source":"USDA FDC 168249"},
  {"id":"kebab_meat_only","name":"Kebab meat only","category":"processed","icon":{"type":"emoji","value":"🍖"},"emoji":"🍖","descriptor":"doner kebab meat, no bread/sauce","servings":[{"name":"150g · portion","qty":150,"unit":"g","type":"default"},{"name":"small (100g)","qty":100,"unit":"g","type":"small"},{"name":"large (200g)","qty":200,"unit":"g","type":"large"}],"per100":{"kcal":280,"protein":18.0,"carbs":3.0,"fiber":0.2,"sugars":0.3,"fat":22.0,"satFat":10.0,"mufa":9.0,"pufa":1.5,"omega3":0.1,"omega6":1.3,"sodium":850,"potassium":260,"calcium":18,"iron":2.2,"magnesium":20,"zinc":3.5,"phosphorus":175,"selenium":18,"iodine":5,"vitA":5,"vitC":0,"vitD":0.2,"vitE":0.4,"vitK":1,"vitB1":0.12,"vitB2":0.25,"vitB3":5.5,"vitB6":0.35,"folate":8,"vitB12":2.4,"choline":70,"his":684.0,"ile":900.0,"leu":1512.0,"lys":1602.0,"met":504.0,"phe":756.0,"thr":810.0,"trp":234.0,"val":954.0},"source":"Industry avg (CalorieKing UK / nutriscan), lamb+beef mix"},
  {"id":"durum_meat_only","name":"Durum meat only","category":"processed","icon":{"type":"emoji","value":"🍖"},"emoji":"🍖","descriptor":"dürüm filling, kebab meat without flatbread","servings":[{"name":"150g · portion","qty":150,"unit":"g","type":"default"},{"name":"small (100g)","qty":100,"unit":"g","type":"small"},{"name":"large (200g)","qty":200,"unit":"g","type":"large"}],"per100":{"kcal":280,"protein":18.0,"carbs":3.0,"fiber":0.2,"sugars":0.3,"fat":22.0,"satFat":10.0,"mufa":9.0,"pufa":1.5,"omega3":0.1,"omega6":1.3,"sodium":850,"potassium":260,"calcium":18,"iron":2.2,"magnesium":20,"zinc":3.5,"phosphorus":175,"selenium":18,"iodine":5,"vitA":5,"vitC":0,"vitD":0.2,"vitE":0.4,"vitK":1,"vitB1":0.12,"vitB2":0.25,"vitB3":5.5,"vitB6":0.35,"folate":8,"vitB12":2.4,"choline":70,"his":684.0,"ile":900.0,"leu":1512.0,"lys":1602.0,"met":504.0,"phe":756.0,"thr":810.0,"trp":234.0,"val":954.0},"source":"Same as kebab meat (same filling, just different wrap)"},
  {"id":"kebab_meat_and_chips","name":"Kebab meat & chips","category":"processed","icon":{"type":"emoji","value":"🍟"},"emoji":"🍟","descriptor":"50% kebab meat + 50% fries","servings":[{"name":"300g · plate","qty":300,"unit":"g","type":"default"},{"name":"small (200g)","qty":200,"unit":"g","type":"small"},{"name":"large (400g)","qty":400,"unit":"g","type":"large"}],"per100":{"kcal":296,"protein":10.7,"carbs":23.0,"fiber":2.0,"sugars":0.4,"fat":18.5,"satFat":6.2,"mufa":8.5,"pufa":2.0,"omega3":0.1,"omega6":1.6,"sodium":520,"potassium":428,"calcium":19,"iron":1.5,"magnesium":29,"zinc":2.0,"phosphorus":151,"selenium":9,"iodine":3,"vitA":3,"vitC":5,"vitD":0.1,"vitE":1.2,"vitK":9,"vitB1":0.16,"vitB2":0.14,"vitB3":3.5,"vitB6":0.3,"folate":24,"vitB12":1.2,"choline":38,"his":406.6,"ile":535.0,"leu":898.8,"lys":952.3,"met":299.6,"phe":449.4,"thr":481.5,"trp":139.1,"val":567.1},"source":"Computed: 50% kebab meat + 50% french fries (USDA FDC 170721)"},
  {"id":"lahmacun_meat_only","name":"Lahmacun meat only","category":"processed","icon":{"type":"emoji","value":"🍖"},"emoji":"🍖","descriptor":"lahmacun spiced meat topping (lamb/beef + onion + spices), no dough","servings":[{"name":"80g · 1 lahmacun topping","qty":80,"unit":"g","type":"default"},{"name":"small (50g)","qty":50,"unit":"g","type":"small"},{"name":"large (120g)","qty":120,"unit":"g","type":"large"}],"per100":{"kcal":220,"protein":18.0,"carbs":5.0,"fiber":1.2,"sugars":2.0,"fat":14.0,"satFat":5.5,"mufa":6.0,"pufa":1.5,"omega3":0.15,"omega6":1.2,"sodium":680,"potassium":320,"calcium":28,"iron":2.5,"magnesium":24,"zinc":3.2,"phosphorus":165,"selenium":15,"iodine":5,"vitA":15,"vitC":8,"vitD":0.2,"vitE":0.8,"vitK":5,"vitB1":0.15,"vitB2":0.25,"vitB3":5.0,"vitB6":0.35,"folate":20,"vitB12":2.0,"choline":65,"his":684.0,"ile":900.0,"leu":1512.0,"lys":1602.0,"met":504.0,"phe":756.0,"thr":810.0,"trp":234.0,"val":954.0},"source":"Estimated from beef/lamb ground + onion + tomato (USDA components)"},
  {"id":"apricot","name":"Apricot","category":"fruit","icon":{"type":"emoji","value":"🍑"},"emoji":"🍑","descriptor":"raw","servings":[{"name":"1 apricot (~35g)","qty":35,"unit":"g","type":"default"},{"name":"small (~30g)","qty":30,"unit":"g","type":"small"},{"name":"medium (~35g)","qty":35,"unit":"g","type":"medium"},{"name":"large (~45g)","qty":45,"unit":"g","type":"large"},{"name":"handful (~80g)","qty":80,"unit":"g","type":"handful"}],"per100":{"kcal":48,"protein":1.4,"carbs":11.1,"fiber":2.0,"sugars":9.2,"fat":0.4,"satFat":0.03,"mufa":0.17,"pufa":0.08,"omega3":0,"omega6":0.08,"sodium":1,"potassium":259,"calcium":13,"iron":0.39,"magnesium":10,"zinc":0.2,"phosphorus":23,"selenium":0.1,"iodine":0.5,"vitA":96,"vitC":10.0,"vitD":0,"vitE":0.89,"vitK":3.3,"vitB1":0.03,"vitB2":0.04,"vitB3":0.6,"vitB6":0.054,"folate":9,"vitB12":0,"choline":2.9,"his":28.0,"ile":39.2,"leu":49.0,"lys":53.2,"met":16.8,"phe":44.8,"thr":36.4,"trp":11.2,"val":42.0},"source":"USDA FDC 171697"},
  {"id":"mango","name":"Mango","category":"fruit","icon":{"type":"emoji","value":"🥭"},"emoji":"🥭","descriptor":"raw","servings":[{"name":"1 medium (~200g)","qty":200,"unit":"g","type":"default"},{"name":"small (~150g)","qty":150,"unit":"g","type":"small"},{"name":"large (~280g)","qty":280,"unit":"g","type":"large"},{"name":"1 cup sliced (~165g)","qty":165,"unit":"g","type":"cup"},{"name":"slice (~50g)","qty":50,"unit":"g","type":"slice"}],"per100":{"kcal":60,"protein":0.82,"carbs":15.0,"fiber":1.6,"sugars":13.7,"fat":0.38,"satFat":0.09,"mufa":0.14,"pufa":0.07,"omega3":0.05,"omega6":0.02,"sodium":1,"potassium":168,"calcium":11,"iron":0.16,"magnesium":10,"zinc":0.09,"phosphorus":14,"selenium":0.6,"iodine":1.0,"vitA":54,"vitC":36.4,"vitD":0,"vitE":0.9,"vitK":4.2,"vitB1":0.028,"vitB2":0.038,"vitB3":0.669,"vitB6":0.119,"folate":43,"vitB12":0,"choline":7.6,"his":16.4,"ile":23.0,"leu":28.7,"lys":31.2,"met":9.8,"phe":26.2,"thr":21.3,"trp":6.6,"val":24.6},"source":"USDA FDC 169910"},
  {"id":"flat_peach","name":"Flat peach","category":"fruit","icon":{"type":"emoji","value":"🍑"},"emoji":"🍑","descriptor":"paraguayo / saturn peach / donut peach, raw","servings":[{"name":"1 paraguayo (~80g)","qty":80,"unit":"g","type":"default"},{"name":"small (~60g)","qty":60,"unit":"g","type":"small"},{"name":"medium (~80g)","qty":80,"unit":"g","type":"medium"},{"name":"large (~120g)","qty":120,"unit":"g","type":"large"}],"per100":{"kcal":39,"protein":0.91,"carbs":9.54,"fiber":1.5,"sugars":8.39,"fat":0.25,"satFat":0.02,"mufa":0.07,"pufa":0.09,"omega3":0.002,"omega6":0.086,"sodium":0,"potassium":190,"calcium":6,"iron":0.25,"magnesium":9,"zinc":0.17,"phosphorus":20,"selenium":0.1,"iodine":0.5,"vitA":16,"vitC":6.6,"vitD":0,"vitE":0.73,"vitK":2.6,"vitB1":0.024,"vitB2":0.031,"vitB3":0.806,"vitB6":0.025,"folate":4,"vitB12":0,"choline":6.1,"his":18.2,"ile":25.5,"leu":31.9,"lys":34.6,"met":10.9,"phe":29.1,"thr":23.7,"trp":7.3,"val":27.3},"source":"USDA FDC 169928 (peach raw — same species, Prunus persica)"},
];

// ═══════════════════════════════════════════════════════════════
// 🧪 NUTRIENT METADATA — 32 nutrientes (con yodo)
// ═══════════════════════════════════════════════════════════════

const NUTRIENT_META = {
  kcal:      { label: 'Calories',        unit: 'kcal', group: 'macro' },
  protein:   { label: 'Protein',        unit: 'g',    group: 'macro' },
  carbs:     { label: 'Carbs',   unit: 'g',    group: 'macro' },
  fiber:     { label: 'Fiber',           unit: 'g',    group: 'macro' },
  sugars:    { label: 'Sugars',        unit: 'g',    group: 'macro' },
  fat:       { label: 'Total fat',  unit: 'g',    group: 'macro' },
  satFat:    { label: 'Saturated fat',  unit: 'g',    group: 'fat' },
  mufa:      { label: 'MUFA',            unit: 'g',    group: 'fat' },
  pufa:      { label: 'PUFA',            unit: 'g',    group: 'fat' },
  omega3:    { label: 'Omega-3',         unit: 'g',    group: 'fat' },
  omega6:    { label: 'Omega-6',         unit: 'g',    group: 'fat' },
  sodium:    { label: 'Sodium',           unit: 'mg',   group: 'mineral' },
  potassium: { label: 'Potassium',         unit: 'mg',   group: 'mineral' },
  calcium:   { label: 'Calcium',          unit: 'mg',   group: 'mineral' },
  iron:      { label: 'Iron',          unit: 'mg',   group: 'mineral' },
  magnesium: { label: 'Magnesium',        unit: 'mg',   group: 'mineral' },
  zinc:      { label: 'Zinc',            unit: 'mg',   group: 'mineral' },
  phosphorus:{ label: 'Phosphorus',         unit: 'mg',   group: 'mineral' },
  selenium:  { label: 'Selenium',         unit: 'µg',   group: 'mineral' },
  iodine:    { label: 'Iodine',            unit: 'µg',   group: 'mineral' },
  vitA:      { label: 'Vitamin A',      unit: 'µg',   group: 'vitamin' },
  vitC:      { label: 'Vitamin C',      unit: 'mg',   group: 'vitamin' },
  vitD:      { label: 'Vitamin D',      unit: 'µg',   group: 'vitamin' },
  vitE:      { label: 'Vitamin E',      unit: 'mg',   group: 'vitamin' },
  vitK:      { label: 'Vitamin K',      unit: 'µg',   group: 'vitamin' },
  vitB1:     { label: 'Thiamin (B1)',    unit: 'mg',   group: 'vitamin' },
  vitB2:     { label: 'Riboflavin (B2)',unit: 'mg',   group: 'vitamin' },
  vitB3:     { label: 'Niacin (B3)',    unit: 'mg',   group: 'vitamin' },
  vitB6:     { label: 'Vitamin B6',     unit: 'mg',   group: 'vitamin' },
  folate:    { label: 'Folate',          unit: 'µg',   group: 'vitamin' },
  vitB12:    { label: 'Vitamin B12',    unit: 'µg',   group: 'vitamin' },
  choline:   { label: 'Choline',          unit: 'mg',   group: 'vitamin' },
  // Essential amino acids (9)
  his:       { label: 'Histidine',       unit: 'mg',   group: 'amino' },
  ile:       { label: 'Isoleucine',      unit: 'mg',   group: 'amino' },
  leu:       { label: 'Leucine',         unit: 'mg',   group: 'amino' },
  lys:       { label: 'Lysine',          unit: 'mg',   group: 'amino' },
  met:       { label: 'Methionine',       unit: 'mg',   group: 'amino' },
  phe:       { label: 'Phenylalanine',    unit: 'mg',   group: 'amino' },
  thr:       { label: 'Threonine',        unit: 'mg',   group: 'amino' },
  trp:       { label: 'Tryptophan',      unit: 'mg',   group: 'amino' },
  val:       { label: 'Valine',          unit: 'mg',   group: 'amino' },
};

const NUTRIENTS = Object.keys(NUTRIENT_META);

const DEFAULT_GOALS = {
  kcal: 2200, protein: 130, carbs: 250, fat: 70, fiber: 30, sugars: 50,
  satFat: 22, omega3: 1.6, omega6: 17,
  sodium: 2300, potassium: 3500, calcium: 1000, iron: 14,
  magnesium: 400, zinc: 11, phosphorus: 700, selenium: 55, iodine: 150,
  vitA: 900, vitC: 90, vitD: 20, vitE: 15, vitK: 120,
  vitB1: 1.2, vitB2: 1.3, vitB3: 16, vitB6: 1.7, folate: 400,
  vitB12: 2.4, choline: 550,
  // Aminoácidos esenciales — WHO/FAO/UNU 2007 para 70kg adulto
  his: 700, ile: 1400, leu: 2730, lys: 2100, met: 1050,
  phe: 1750, thr: 1050, trp: 280, val: 1820,
};

// ═══════════════════════════════════════════════════════════════
// 👤 CALCULADORA DE REQUERIMIENTOS — Mifflin-St Jeor + RDA
// ═══════════════════════════════════════════════════════════════

const ACTIVITY_FACTORS = {
  sedentary:  { factor: 1.2,   label: 'Sedentary', desc: 'Little or no exercise' },
  light:      { factor: 1.375, label: 'Light',     desc: '1-3 sessions/week' },
  moderate:   { factor: 1.55,  label: 'Moderate',   desc: '3-5 sessions/week' },
  active:     { factor: 1.725, label: 'Active',     desc: '6-7 sessions/week' },
  veryActive: { factor: 1.9,   label: 'Very active', desc: 'Athlete or physical job' },
};

const GOAL_ADJUSTMENTS = {
  lose:     { factor: 0.80, label: 'Lose weight',  desc: '-20% deficit' },
  maintain: { factor: 1.00, label: 'Maintain',     desc: 'Maintenance' },
  gain:     { factor: 1.15, label: 'Gain weight',   desc: '+15% surplus' },
};

const SEX_OPTIONS = {
  male:   { label: 'Male' },
  female: { label: 'Female' },
};

const calcBMR = (sex, weightKg, heightCm, age) => {
  if (!weightKg || !heightCm || !age) return null;
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return sex === 'female' ? base - 161 : base + 5;
};

const calcGoalsFromProfile = (profile) => {
  const { sex, weightKg, heightCm, age, activity, goal } = profile;
  const bmr = calcBMR(sex, weightKg, heightCm, age);
  if (!bmr) return null;
  const tdee = bmr * ACTIVITY_FACTORS[activity].factor;
  const kcal = Math.round(tdee * GOAL_ADJUSTMENTS[goal].factor);
  const proteinPerKg = goal === 'gain' ? 2.0 : goal === 'lose' ? 2.2 : 1.6;
  const protein = Math.round(weightKg * proteinPerKg);
  const fat = Math.round((kcal * 0.28) / 9);
  const carbs = Math.round((kcal - protein * 4 - fat * 9) / 4);
  const fiber = Math.round(kcal * 14 / 1000);
  const sugars = Math.round(kcal * 0.10 / 4);
  const isFemale = sex === 'female';
  return {
    kcal, protein, carbs, fat, fiber, sugars,
    satFat: Math.round(kcal * 0.10 / 9),
    omega3: isFemale ? 1.1 : 1.6,
    omega6: isFemale ? 12 : 17,
    sodium: 2300,
    potassium: isFemale ? 2600 : 3400,
    calcium: age >= 50 ? 1200 : 1000,
    iron: isFemale && age < 51 ? 18 : 8,
    magnesium: isFemale ? (age >= 31 ? 320 : 310) : (age >= 31 ? 420 : 400),
    zinc: isFemale ? 8 : 11,
    phosphorus: 700, selenium: 55, iodine: 150,
    vitA: isFemale ? 700 : 900,
    vitC: isFemale ? 75 : 90,
    vitD: age >= 70 ? 20 : 15,
    vitE: 15,
    vitK: isFemale ? 90 : 120,
    vitB1: isFemale ? 1.1 : 1.2,
    vitB2: isFemale ? 1.1 : 1.3,
    vitB3: isFemale ? 14 : 16,
    vitB6: age >= 51 ? 1.7 : 1.3,
    folate: 400, vitB12: 2.4,
    choline: isFemale ? 425 : 550,
    // Aminoácidos esenciales — escalan por peso corporal (mg/kg WHO 2007)
    his: Math.round(weightKg * 10),
    ile: Math.round(weightKg * 20),
    leu: Math.round(weightKg * 39),
    lys: Math.round(weightKg * 30),
    met: Math.round(weightKg * 15),
    phe: Math.round(weightKg * 25),
    thr: Math.round(weightKg * 15),
    trp: Math.round(weightKg * 4),
    val: Math.round(weightKg * 26),
  };
};

const CATEGORIES = {
  grain: { label: 'Grains', emoji: '🌾' },
  vegetable: { label: 'Vegetables', emoji: '🥬' },
  fruit: { label: 'Fruits', emoji: '🍎' },
  animal: { label: 'Meat & Fish', emoji: '🥩' },
  legume: { label: 'Legumes', emoji: '🫘' },
  nut: { label: 'Nuts & Seeds', emoji: '🌰' },
  dairy: { label: 'Dairy', emoji: '🧀' },
  processed: { label: 'Processed', emoji: '🥫' },
  seaweed: { label: 'Seaweed', emoji: '🌿' },
  fat: { label: 'Oils & Fats', emoji: '🫒' },
  seasoning: { label: 'Seasonings', emoji: '🧂' },
  other: { label: 'Other', emoji: '🍽️' },
};

// ═══════════════════════════════════════════════════════════════
// 🧮 CONVERSIÓN DE UNIDADES — con tsp/tbsp/cup
// ═══════════════════════════════════════════════════════════════

const VOLUME_UNITS_ML = {
  ml: 1, tsp: 5, tbsp: 15, cup: 240, fl_oz: 29.57,
};

const DENSITY_BY_CATEGORY = {
  fat: 0.92, processed: 1.05, seasoning: 1.20, default: 1.00,
};

const getDensity = (food) => DENSITY_BY_CATEGORY[food.category] ?? DENSITY_BY_CATEGORY.default;

const toGrams = (food, qty, unit) => {
  if (!qty || qty <= 0) return 0;
  if (unit === 'g') return qty;
  if (unit === 'ml') return qty * getDensity(food);
  if (VOLUME_UNITS_ML[unit]) return qty * VOLUME_UNITS_ML[unit] * getDensity(food);
  if (unit === 'pinch') return qty * 0.36;
  const s = food.servings?.find(s => s.name === unit);
  if (s) return qty * s.qty * (s.unit === 'ml' ? getDensity(food) : 1);
  return qty;
};

const computeFoodNutrients = (entry, foodsDb) => {
  const food = foodsDb.find(f => f.id === entry.foodId);
  if (!food) return null;
  const grams = toGrams(food, entry.qty, entry.unit);
  const factor = grams / 100;
  const result = { foodId: food.id, name: food.name, emoji: food.emoji, icon: food.icon, grams };
  NUTRIENTS.forEach(n => { result[n] = +((food.per100?.[n] ?? 0) * factor).toFixed(3); });
  return result;
};

const aggregateNutrients = (entries, foodsDb) => {
  const breakdown = entries.map(e => computeFoodNutrients(e, foodsDb)).filter(Boolean);
  const totals = NUTRIENTS.reduce((acc, n) => ({ ...acc, [n]: 0 }), {});
  breakdown.forEach(b => NUTRIENTS.forEach(n => { totals[n] += b[n]; }));
  NUTRIENTS.forEach(n => { totals[n] = +totals[n].toFixed(2); });
  return { totals, breakdown };
};

const breakdownBy = (breakdown, nutrient) =>
  [...breakdown].filter(b => b[nutrient] > 0).sort((a,b) => b[nutrient] - a[nutrient]);

// ════════════════════════════════════════════════════════════════
// 🔄 ID migration v5 — legacy Spanish IDs → English
// Applied once at boot to existing localStorage data (history, templates, favorites)
// ════════════════════════════════════════════════════════════════
const LEGACY_ID_MAP = {
  'patata': 'potato',
  'boniato': 'sweet_potato',
  'arroz_integral': 'brown_rice',
  'arroz_sushi': 'sushi_rice',
  'arroz_sushi_sazonado': 'seasoned_sushi_rice',
  'noquis': 'gnocchi',
  'pan_blanco': 'white_bread',
  'lechuga': 'lettuce',
  'zanahoria': 'carrot',
  'cebolla': 'onion',
  'pimiento_verde': 'green_pepper',
  'pimiento_rojo': 'red_pepper',
  'ajo': 'garlic',
  'cerezas': 'cherries',
  'sandia': 'watermelon',
  'mandarina': 'mandarin',
  'pechuga_de_pollo': 'chicken_breast',
  'lomo_de_cerdo': 'pork_loin',
  'carrilleras_de_cerdo': 'pork_cheeks',
  'lubina': 'sea_bass',
  'salmon_ahumado': 'smoked_salmon',
  'atun_en_lata': 'canned_tuna',
  'lentejas': 'lentils',
  'edamame_tostado': 'roasted_edamame',
  'pipas_de_girasol': 'sunflower_seeds',
  'pipas_de_calabaza': 'pumpkin_seeds',
  'anacardos': 'cashews',
  'almendras': 'almonds',
  'parmesano': 'parmesan',
  'queso_oveja_curado': 'aged_sheep_cheese',
  'queso_cabra_curado': 'aged_goat_cheese',
  'salsa_arrabiata': 'arrabbiata_sauce',
  'salsa_de_soja': 'soy_sauce',
  'txorizo': 'chorizo',
  'alga_nori': 'nori_seaweed',
  'alga_wakame': 'wakame_seaweed',
  'aceite_de_oliva': 'olive_oil',
  'maicena': 'cornstarch',
  'harina_de_trigo': 'wheat_flour',
  'sal_yodada': 'iodized_salt'
};

const migrateEntryId = (foodId) => LEGACY_ID_MAP[foodId] || foodId;

const migrateMeals = (meals) => meals.map(m => ({
  ...m,
  entries: m.entries.map(e => ({ ...e, foodId: migrateEntryId(e.foodId) })),
}));

const migrateHistory = (history) => {
  const out = {};
  for (const date in history) out[date] = migrateMeals(history[date] || []);
  return out;
};

const migrateTemplates = (templates) => templates.map(t => ({
  ...t,
  entries: t.entries.map(e => ({ ...e, foodId: migrateEntryId(e.foodId) })),
}));

const migrateFavorites = (favs) => favs.map(migrateEntryId);

const STORAGE = {
  async get(key, fallback) {
    try {
      const v = localStorage.getItem('nutriapp:' + key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) { return fallback; }
  },
  async set(key, value) {
    try { localStorage.setItem('nutriapp:' + key, JSON.stringify(value)); }
    catch (e) { console.warn('localStorage set fail', e); }
  },
};

const todayISO = () => new Date().toISOString().slice(0, 10);
const uid = () => Math.random().toString(36).slice(2, 10);
const slugify = (s) => s.toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

const C = {
  bg: '#0a0a0f', bgElev: '#13131a', bgElev2: '#1c1c25',
  border: '#262631', text: '#f5f5f7', textDim: '#9a9aa8', textMuted: '#5c5c6b',
  accent: '#c5f547', accent2: '#7ee5d8',
  protein: '#ff6b9d', carbs: '#ffb84d', fat: '#b48dff', fiber: '#7ee5d8',
  danger: '#ff5470',
};

const SEGMENT_COLORS = [C.accent, C.protein, C.carbs, C.fiber, C.fat, '#ff9b6b', '#6bb4ff', '#ffe066'];

// ═══════════════════════════════════════════════════════════════
// 🎨 FOOD ICON — emoji o SVG inline
// ═══════════════════════════════════════════════════════════════

const FoodIcon = ({ food, size = 24 }) => {
  // Compatibilidad: si no hay icon, caer al emoji legacy
  const icon = food.icon || { type: 'emoji', value: food.emoji || '🍽️' };
  if (icon.type === 'svg') {
    return (
      <span
        style={{ display: 'inline-flex', width: size, height: size, lineHeight: 0, flexShrink: 0 }}
        dangerouslySetInnerHTML={{
          __html: icon.value.replace(
            /<svg /,
            `<svg width="${size}" height="${size}" `
          )
        }}
      />
    );
  }
  return <span style={{ fontSize: size, lineHeight: 1 }}>{icon.value}</span>;
};

// ═══════════════════════════════════════════════════════════════
// 🧩 PRIMITIVAS
// ═══════════════════════════════════════════════════════════════

const Ring = ({ value, goal, color, size = 110, stroke = 9, children }) => {
  const pct = Math.min(100, (value / goal) * 100);
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={C.border} strokeWidth={stroke}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(.4,0,.2,1)' }}/>
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        {children}
      </div>
    </div>
  );
};

const Modal = ({ open, onClose, title, children, fullHeight }) => {
  if (!open) return null;
  return (
    <div onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
        zIndex: 100, display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        backdropFilter: 'blur(8px)', animation: 'fadeIn 0.2s',
      }}>
      <div onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: 520, background: C.bgElev,
          borderRadius: '24px 24px 0 0',
          height: fullHeight ? '95vh' : 'auto',
          maxHeight: fullHeight ? '95vh' : '90vh',
          animation: 'slideUp 0.3s cubic-bezier(.4,0,.2,1)',
          border: `1px solid ${C.border}`, borderBottom: 'none',
          display: 'flex', flexDirection: 'column',
        }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px 20px 12px', flexShrink: 0,
          borderBottom: `1px solid ${C.border}`,
        }}>
          <h2 style={{ fontSize: 17, fontWeight: 700, margin: 0, fontFamily: 'Georgia, serif', letterSpacing: '-0.01em' }}>
            {title}
          </h2>
          <button onClick={onClose}
            style={{ background: C.bgElev2, border: 'none', borderRadius: '50%', width: 32, height: 32, color: C.text, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={16}/>
          </button>
        </div>
        <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '14px 20px 20px', display: 'flex', flexDirection: 'column' }}>
          {children}
        </div>
      </div>
    </div>
  );
};

const Btn = ({ children, onClick, variant = 'default', size = 'md', style = {}, ...rest }) => {
  const styles = {
    default: { background: C.bgElev2, color: C.text, border: `1px solid ${C.border}` },
    primary: { background: C.accent, color: '#000', border: 'none' },
    ghost: { background: 'transparent', color: C.text, border: `1px solid ${C.border}` },
    danger: { background: 'transparent', color: C.danger, border: `1px solid ${C.danger}40` },
  };
  const sizes = {
    sm: { padding: '6px 10px', fontSize: 12 },
    md: { padding: '10px 14px', fontSize: 13 },
    lg: { padding: '14px 18px', fontSize: 15 },
  };
  return (
    <button onClick={onClick} {...rest}
      style={{
        borderRadius: 10, fontWeight: 600, cursor: 'pointer',
        fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center',
        gap: 6, justifyContent: 'center',
        ...styles[variant], ...sizes[size], ...style,
      }}>{children}</button>
  );
};

const TextInput = (props) => (
  <input {...props}
    style={{
      padding: '10px 12px', borderRadius: 10, background: C.bgElev2,
      border: `1px solid ${C.border}`, color: C.text, fontSize: 14,
      outline: 'none', fontFamily: 'inherit', width: '100%',
      ...props.style,
    }}/>
);

// ═══════════════════════════════════════════════════════════════
// 🔍 BUSCADOR
// ═══════════════════════════════════════════════════════════════

const FoodSearch = ({ foodsDb, onPick, favorites, recent, onCreateNew, templates = [], onPickTemplate, foodsDbForTemplate }) => {
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');

  const results = useMemo(() => {
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    let list = foodsDb;
    if (filter !== 'all') list = list.filter(f => f.category === filter);
    if (!q.trim()) {
      const favSet = new Set(favorites);
      const recIdx = new Map(recent.map((id, i) => [id, i]));
      return [...list].sort((a, b) => {
        const fa = favSet.has(a.id) ? 0 : 1, fb = favSet.has(b.id) ? 0 : 1;
        if (fa !== fb) return fa - fb;
        const ra = recIdx.has(a.id) ? recIdx.get(a.id) : 1000;
        const rb = recIdx.has(b.id) ? recIdx.get(b.id) : 1000;
        return ra - rb;
      });
    }
    const nq = norm(q);
    return list.filter(f => norm(f.name).includes(nq) || norm(f.descriptor || '').includes(nq));
  }, [q, filter, favorites, recent, foodsDb]);

  const cats = [{ id: 'all', label: 'All', emoji: '✨' }]
    .concat(Object.entries(CATEGORIES).map(([id, m]) => ({ id, label: m.label, emoji: m.emoji })));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, margin: '-14px -20px -20px' }}>
      <div style={{
        flexShrink: 0,
        background: C.bgElev,
        padding: '14px 20px 8px',
        borderBottom: `1px solid ${C.border}`,
      }}>
        <div style={{ position: 'relative', marginBottom: 10 }}>
          <Search size={18} style={{ position: 'absolute', left: 14, top: 14, color: C.textDim }}/>
          <input autoFocus value={q} onChange={e => setQ(e.target.value)}
            placeholder="Search food…"
            style={{
              width: '100%', padding: '13px 14px 13px 42px', borderRadius: 14,
              background: C.bgElev2, border: `1px solid ${C.border}`, color: C.text,
              fontSize: 16, outline: 'none', fontFamily: 'inherit',
            }}/>
        </div>
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4, scrollbarWidth: 'none' }}>
          {cats.map(c => (
            <button key={c.id} onClick={() => setFilter(c.id)}
              style={{
                padding: '6px 12px', borderRadius: 100, border: 'none',
                background: filter === c.id ? C.accent : C.bgElev2,
                color: filter === c.id ? '#000' : C.textDim,
                fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap', cursor: 'pointer',
                fontFamily: 'inherit', flexShrink: 0,
              }}>{c.emoji} {c.label}</button>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 20px 20px' }}>
        {!q.trim() && templates.length > 0 && onPickTemplate && (
          <>
            <div style={{ padding: '8px 12px 6px', fontSize: 10, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>
              Saved meals
            </div>
            {templates.map(t => {
              const totalKcal = t.entries.reduce((s, e) => {
                const food = foodsDbForTemplate?.find(f => f.id === e.foodId);
                if (!food) return s;
                const grams = toGrams(food, e.qty, e.unit);
                return s + (food.per100.kcal * grams / 100);
              }, 0);
              return (
                <button key={t.id} onClick={() => onPickTemplate(t)}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                    padding: '10px 12px', background: 'transparent', border: 'none',
                    borderBottom: `1px solid ${C.border}`, color: C.text, cursor: 'pointer',
                    textAlign: 'left', fontFamily: 'inherit',
                  }}>
                  <div style={{ width: 24, height: 24, borderRadius: 6, background: C.accent + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Star size={14} fill={C.accent} color={C.accent}/>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{t.name}</div>
                    <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>
                      {t.entries.length} {t.entries.length === 1 ? 'food' : 'foods'} · {Math.round(totalKcal)} kcal
                    </div>
                  </div>
                  <Plus size={18} color={C.accent}/>
                </button>
              );
            })}
            <div style={{ padding: '12px 12px 6px', fontSize: 10, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>
              Foods
            </div>
          </>
        )}
        {results.slice(0, 60).map(f => (
          <button key={f.id} onClick={() => onPick(f)}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', background: 'transparent', border: 'none',
              borderBottom: `1px solid ${C.border}`, color: C.text, cursor: 'pointer',
              textAlign: 'left', fontFamily: 'inherit',
            }}>
            <FoodIcon food={f} size={24}/>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{f.name}</span>
                {favorites.includes(f.id) && <Star size={11} fill={C.accent} color={C.accent}/>}
              </div>
              <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>
                {Math.round(f.per100.kcal)} kcal · {f.per100.protein}P / {f.per100.carbs}C / {f.per100.fat}G per 100g
              </div>
            </div>
            <Plus size={18} color={C.accent}/>
          </button>
        ))}
        {results.length === 0 && q.trim() && (
          <div style={{ padding: 24, textAlign: 'center', color: C.textMuted }}>
            <AlertCircle size={32} style={{ opacity: 0.4, marginBottom: 8 }}/>
            <div style={{ fontSize: 13, marginBottom: 12 }}>No encuentro "{q}"</div>
            <Btn variant="primary" size="sm" onClick={() => onCreateNew(q)}>
              <Plus size={14}/> Create new food
            </Btn>
          </div>
        )}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// ⚖️ QTY INPUT — con tsp/tbsp y pesos estándar
// ═══════════════════════════════════════════════════════════════

const QtyInput = ({ food, onConfirm, onCancel, initial }) => {
  const isLiquid = food.servings?.[0]?.unit === 'ml' || food.category === 'fat';
  const defaultServing = food.servings?.[0];
  const [qty, setQty] = useState(initial?.qty ?? (defaultServing?.qty || 100));
  const [unit, setUnit] = useState(initial?.unit ?? (isLiquid ? 'ml' : 'g'));

  const grams = toGrams(food, +qty || 0, unit);
  const factor = grams / 100;
  const p100 = food.per100;

  const presets = [];
  (food.servings || []).forEach(s => {
    if (s.type && s.type !== 'default') {
      const labels = { small: 'Small', medium: 'Medium', large: 'Large',
                       slice: 'Slice', cup: '1 cup', handful: 'Handful', piece: '1 unit' };
      const sizeLabel = labels[s.type] || s.name;
      presets.push({ qty: 1, unit: s.name, label: `${sizeLabel} (${s.qty}${s.unit})` });
    }
  });
  if (defaultServing) {
    presets.push({ qty: defaultServing.qty, unit: defaultServing.unit, label: `${defaultServing.qty}${defaultServing.unit} · ${defaultServing.name}` });
  }
  if (food.category === 'seasoning') {
    presets.push({ qty: 1, unit: 'pinch', label: '1 pinch' });
    presets.push({ qty: 1, unit: 'tsp', label: '1 tsp' });
    presets.push({ qty: 1, unit: 'tbsp', label: '1 tbsp' });
  } else if (isLiquid) {
    presets.push({ qty: 1, unit: 'tsp', label: '1 tsp (5ml)' });
    presets.push({ qty: 1, unit: 'tbsp', label: '1 tbsp (15ml)' });
    presets.push({ qty: 100, unit: 'ml', label: '100ml' });
    presets.push({ qty: 250, unit: 'ml', label: '250ml' });
  } else {
    presets.push({ qty: 50, unit: 'g', label: '50g' });
    presets.push({ qty: 100, unit: 'g', label: '100g' });
    presets.push({ qty: 150, unit: 'g', label: '150g' });
    presets.push({ qty: 200, unit: 'g', label: '200g' });
  }

  const baseUnits = isLiquid || food.category === 'fat'
    ? ['ml', 'tsp', 'tbsp', 'cup', 'g']
    : food.category === 'seasoning'
      ? ['g', 'pinch', 'tsp', 'tbsp']
      : ['g', 'ml', 'tsp', 'tbsp', 'cup'];
  const servingUnits = (food.servings || []).map(s => s.name);
  const units = [...new Set([...baseUnits, ...servingUnits])];

  const unitLabels = {
    g: 'g', ml: 'ml', tsp: 'tsp', tbsp: 'tbsp', cup: 'cup',
    pinch: 'pinch', fl_oz: 'fl oz',
  };

  return (
    <div>
      <div style={{ textAlign: 'center', padding: '4px 0 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}><FoodIcon food={food} size={52}/></div>
        <div style={{ fontSize: 17, fontWeight: 600, marginTop: 4 }}>{food.name}</div>
        {food.descriptor && (
          <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>{food.descriptor}</div>
        )}
        <div style={{ fontSize: 11, color: C.textDim, marginTop: 4 }}>
          {Math.round(p100.kcal)} kcal · {p100.protein}P · {p100.carbs}C · {p100.fat}G per 100g
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12, width: '100%' }}>
        <input type="number" value={qty} onChange={e => setQty(e.target.value)}
          inputMode="decimal" autoFocus min="0" step="0.1"
          style={{
            flex: 1, minWidth: 0, padding: 14, borderRadius: 12, border: `1px solid ${C.border}`,
            background: C.bgElev2, color: C.text, fontSize: 22, fontWeight: 700,
            textAlign: 'center', outline: 'none', fontFamily: 'Georgia, serif',
          }}/>
        <select value={unit} onChange={e => setUnit(e.target.value)}
          style={{
            padding: '0 10px', borderRadius: 12, border: `1px solid ${C.border}`,
            background: C.bgElev2, color: C.text, fontSize: 14, outline: 'none',
            width: 80, flexShrink: 0, fontFamily: 'inherit',
          }}>
          {units.map(u => (
            <option key={u} value={u}>{unitLabels[u] || u}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
        {presets.map((p, i) => (
          <button key={i} onClick={() => { setQty(p.qty); setUnit(p.unit); }}
            style={{
              padding: '6px 12px', borderRadius: 100, border: `1px solid ${C.border}`,
              background: 'transparent', color: C.textDim, fontSize: 12,
              cursor: 'pointer', fontFamily: 'inherit',
            }}>{p.label}</button>
        ))}
      </div>

      <div style={{
        background: C.bgElev2, borderRadius: 14, padding: 14,
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 8,
      }}>
        {[
          { l: 'kcal', v: Math.round(p100.kcal * factor), c: C.accent },
          { l: 'P', v: (p100.protein * factor).toFixed(1) + 'g', c: C.protein },
          { l: 'C', v: (p100.carbs * factor).toFixed(1) + 'g', c: C.carbs },
          { l: 'G', v: (p100.fat * factor).toFixed(1) + 'g', c: C.fat },
        ].map(m => (
          <div key={m.l} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: m.c, fontFamily: 'Georgia, serif' }}>{m.v}</div>
            <div style={{ fontSize: 10, color: C.textDim, textTransform: 'uppercase', letterSpacing: 0.5 }}>{m.l}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', fontSize: 11, color: C.textMuted, marginBottom: 16 }}>
        ≈ {grams.toFixed(1)}g
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <Btn variant="ghost" size="lg" onClick={onCancel} style={{ flex: 1 }}>Cancel</Btn>
        <Btn variant="primary" size="lg" onClick={() => onConfirm({ qty: +qty, unit })} style={{ flex: 2 }}>
          {initial ? 'Save' : 'Add'}
        </Btn>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 🧪 EDITOR DE ALIMENTOS
// ═══════════════════════════════════════════════════════════════

const FoodEditor = ({ food, onSave, onCancel, onDelete, existingIds }) => {
  const isNew = !food.id || !existingIds.includes(food.id);
  const initialCategory = food.category || 'other';
  // Para foods nuevos, default emoji = el de la categoría
  const initialEmoji = food.emoji || (isNew ? (CATEGORIES[initialCategory]?.emoji || '🍽️') : '🍽️');
  const [form, setForm] = useState({
    id: food.id || '',
    name: food.name || '',
    category: initialCategory,
    emoji: initialEmoji,
    descriptor: food.descriptor || '',
    servings: food.servings?.length ? [...food.servings] : [{ name: 'serving', qty: 100, unit: 'g', type: 'default' }],
    per100: { ...NUTRIENTS.reduce((a, n) => ({ ...a, [n]: 0 }), {}), ...(food.per100 || {}) },
    source: food.source || 'Manual',
  });
  // Marca que el usuario tocó el emoji manualmente (para no sobrescribirlo al cambiar categoría)
  const [emojiCustom, setEmojiCustom] = useState(false);

  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const setCategory = (cat) => setForm(f => {
    const next = { ...f, category: cat };
    // Si el usuario no editó el emoji manualmente, lo actualizamos al de la nueva categoría
    if (!emojiCustom && CATEGORIES[cat]) next.emoji = CATEGORIES[cat].emoji;
    return next;
  });
  const setEmoji = (v) => { setEmojiCustom(true); setForm(f => ({ ...f, emoji: v })); };
  const setNutrient = (n, v) => setForm(f => ({ ...f, per100: { ...f.per100, [n]: +v || 0 } }));
  const setServing = (i, k, v) => setForm(f => ({
    ...f, servings: f.servings.map((s, idx) => idx === i ? { ...s, [k]: k === 'qty' ? +v || 0 : v } : s)
  }));
  const addServing = () => setForm(f => ({ ...f, servings: [...f.servings, { name: 'serving', qty: 100, unit: 'g', type: 'default' }] }));
  const removeServing = (i) => setForm(f => ({ ...f, servings: f.servings.filter((_, idx) => idx !== i) }));

  const handleSave = () => {
    const id = form.id || slugify(form.name);
    if (!id || !form.name.trim()) { alert('Name is required'); return; }
    if (isNew && existingIds.includes(id)) { alert('A food with this name already exists'); return; }
    // Asegura que icon es coherente con el emoji actual (a menos que ya sea un SVG custom)
    const icon = (form.icon && form.icon.type === 'svg')
      ? form.icon
      : { type: 'emoji', value: form.emoji };
    onSave({ ...form, id, icon });
  };

  const groups = [
    { id: 'macro', label: 'Macronutrients' },
    { id: 'fat', label: 'Fat details' },
    { id: 'amino', label: 'Essential amino acids' },
    { id: 'mineral', label: 'Minerals' },
    { id: 'vitamin', label: 'Vitamins' },
  ];
  const [openGroups, setOpenGroups] = useState({ macro: true });
  const toggleGroup = (id) => setOpenGroups(g => ({ ...g, [id]: !g[id] }));

  return (
    <div>
      <div style={{ marginBottom: 14, padding: 14, background: C.bgElev2, borderRadius: 14 }}>
        <div style={{ fontSize: 10, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 10 }}>Basic info</div>
        <div style={{ display: 'grid', gridTemplateColumns: '50px 1fr', gap: 8, marginBottom: 8 }}>
          <input value={form.emoji} onChange={e => setEmoji(e.target.value)} maxLength={2}
            style={{ padding: 10, borderRadius: 10, background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontSize: 22, textAlign: 'center', outline: 'none', fontFamily: 'inherit' }}/>
          <TextInput value={form.name} onChange={e => setField('name', e.target.value)} placeholder="Food name" style={{ fontSize: 15, fontWeight: 600 }}/>
        </div>
        <TextInput value={form.descriptor} onChange={e => setField('descriptor', e.target.value)} placeholder="Optional descriptor" style={{ marginBottom: 8, fontSize: 12 }}/>
        <select value={form.category} onChange={e => setCategory(e.target.value)}
          style={{ width: '100%', padding: '10px 12px', borderRadius: 10, background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontSize: 13, outline: 'none', fontFamily: 'inherit' }}>
          {Object.entries(CATEGORIES).map(([id, m]) => (
            <option key={id} value={id}>{m.emoji} {m.label}</option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: 14, padding: 14, background: C.bgElev2, borderRadius: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ fontSize: 10, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>Typical servings</div>
          <Btn variant="ghost" size="sm" onClick={addServing}><Plus size={12}/> Add</Btn>
        </div>
        {form.servings.map((s, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 70px 60px 32px', gap: 6, marginBottom: 6 }}>
            <TextInput value={s.name} onChange={e => setServing(i, 'name', e.target.value)} placeholder="name" style={{ fontSize: 12, padding: '8px 10px' }}/>
            <TextInput type="number" value={s.qty} onChange={e => setServing(i, 'qty', e.target.value)} style={{ fontSize: 12, padding: '8px 10px', textAlign: 'right' }}/>
            <select value={s.unit} onChange={e => setServing(i, 'unit', e.target.value)}
              style={{ padding: '8px', borderRadius: 10, background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontSize: 12, outline: 'none', fontFamily: 'inherit' }}>
              <option value="g">g</option>
              <option value="ml">ml</option>
            </select>
            <button onClick={() => removeServing(i)} disabled={form.servings.length === 1}
              style={{ background: 'transparent', border: `1px solid ${C.border}`, borderRadius: 10, color: form.servings.length === 1 ? C.textMuted : C.danger, cursor: form.servings.length === 1 ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Trash2 size={12}/>
            </button>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 10, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>
        Nutritional values per 100g
      </div>
      {groups.map(g => {
        const items = NUTRIENTS.filter(n => NUTRIENT_META[n].group === g.id);
        const isOpen = openGroups[g.id];
        return (
          <div key={g.id} style={{ marginBottom: 10, background: C.bgElev2, borderRadius: 14, overflow: 'hidden' }}>
            <button onClick={() => toggleGroup(g.id)}
              style={{ width: '100%', padding: '10px 14px', background: 'transparent', border: 'none', color: C.text, fontFamily: 'inherit', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{g.label}</span>
              {isOpen ? <ChevronDown size={14}/> : <ChevronRight size={14}/>}
            </button>
            {isOpen && (
              <div style={{ padding: '0 14px 12px' }}>
                {items.map(n => {
                  const m = NUTRIENT_META[n];
                  return (
                    <div key={n} style={{ display: 'grid', gridTemplateColumns: '1fr 100px 30px', gap: 6, alignItems: 'center', padding: '6px 0', borderTop: `1px solid ${C.border}` }}>
                      <span style={{ fontSize: 12 }}>{m.label}</span>
                      <input type="number" value={form.per100[n]} onChange={e => setNutrient(n, e.target.value)} step="0.01" min="0"
                        style={{ padding: '6px 10px', borderRadius: 8, background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontSize: 12, textAlign: 'right', outline: 'none', fontFamily: 'inherit', fontVariantNumeric: 'tabular-nums' }}/>
                      <span style={{ fontSize: 10, color: C.textDim }}>{m.unit}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        {!isNew && (
          <Btn variant="danger" size="lg" onClick={() => { if (confirm(`Delete "${form.name}"?`)) onDelete(form.id); }}>
            <Trash2 size={14}/>
          </Btn>
        )}
        <Btn variant="ghost" size="lg" onClick={onCancel} style={{ flex: 1 }}>Cancel</Btn>
        <Btn variant="primary" size="lg" onClick={handleSave} style={{ flex: 2 }}>
          <Check size={16}/> {isNew ? 'Create' : 'Save'}
        </Btn>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 📚 GESTOR DE BBDD
// ═══════════════════════════════════════════════════════════════

const FoodManager = ({ foodsDb, setFoodsDb }) => {
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState(null);
  const [importText, setImportText] = useState('');
  const [importing, setImporting] = useState(false);

  const filtered = useMemo(() => {
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    let list = foodsDb;
    if (filter !== 'all') list = list.filter(f => f.category === filter);
    if (q.trim()) {
      const nq = norm(q);
      list = list.filter(f => norm(f.name).includes(nq));
    }
    return list;
  }, [foodsDb, q, filter]);

  const handleSave = (food) => {
    setFoodsDb(prev => {
      const exists = prev.find(f => f.id === food.id);
      if (exists) return prev.map(f => f.id === food.id ? food : f);
      return [...prev, food];
    });
    setEditing(null);
  };
  const handleDelete = (id) => { setFoodsDb(prev => prev.filter(f => f.id !== id)); setEditing(null); };

  const exportDb = () => {
    const json = JSON.stringify(foodsDb, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `foods-${todayISO()}.json`; a.click();
    URL.revokeObjectURL(url);
  };

  // Parser CSV simple — soporta comillas dobles y comas dentro de strings
  const parseCSV = (text) => {
    const lines = text.replace(/\r\n?/g, '\n').split('\n').filter(l => l.trim());
    if (!lines.length) return [];
    const parseLine = (line) => {
      const cells = [];
      let cur = '', inStr = false;
      for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if (c === '"') {
          if (inStr && line[i + 1] === '"') { cur += '"'; i++; }
          else inStr = !inStr;
        } else if (c === ',' && !inStr) {
          cells.push(cur); cur = '';
        } else cur += c;
      }
      cells.push(cur);
      return cells.map(c => c.trim());
    };
    const headers = parseLine(lines[0]).map(h => h.toLowerCase().trim());
    return lines.slice(1).map(line => {
      const cells = parseLine(line);
      const obj = {};
      headers.forEach((h, i) => obj[h] = cells[i]);
      return obj;
    });
  };

  // Mapeo de columnas CSV → nutrientes (acepta variantes comunes)
  const CSV_NUTRIENT_ALIASES = {
    kcal:       ['kcal', 'calories', 'energy', 'energy (kcal)', 'energy_kcal'],
    protein:    ['protein', 'protein (g)', 'protein_g'],
    carbs:      ['carbs', 'carbohydrate', 'carbohydrates', 'carbs (g)', 'carbohydrate (g)'],
    fiber:      ['fiber', 'fibre', 'fiber (g)', 'dietary fiber'],
    sugars:     ['sugars', 'sugar', 'sugars (g)'],
    fat:        ['fat', 'total fat', 'fat (g)', 'total fat (g)'],
    satFat:     ['saturated fat', 'satfat', 'saturated_fat'],
    sodium:     ['sodium', 'sodium (mg)', 'na'],
    potassium:  ['potassium', 'potassium (mg)', 'k'],
    calcium:    ['calcium', 'calcium (mg)', 'ca'],
    iron:       ['iron', 'iron (mg)', 'fe'],
    magnesium:  ['magnesium', 'magnesium (mg)', 'mg'],
    zinc:       ['zinc', 'zinc (mg)', 'zn'],
    phosphorus: ['phosphorus', 'phosphorus (mg)', 'p'],
    selenium:   ['selenium', 'selenium (µg)', 'selenium (ug)', 'se'],
    iodine:     ['iodine', 'iodine (µg)', 'iodine (ug)', 'i'],
    vitA:       ['vitamin a', 'vit a', 'vitamin a (µg)'],
    vitC:       ['vitamin c', 'vit c', 'ascorbic acid'],
    vitD:       ['vitamin d', 'vit d', 'vitamin d3'],
    vitE:       ['vitamin e', 'vit e', 'tocopherol'],
    vitK:       ['vitamin k', 'vit k'],
    vitB1:      ['thiamin', 'thiamine', 'vitamin b1', 'b1'],
    vitB2:      ['riboflavin', 'vitamin b2', 'b2'],
    vitB3:      ['niacin', 'vitamin b3', 'b3'],
    vitB6:      ['vitamin b6', 'b6', 'pyridoxine'],
    folate:     ['folate', 'folic acid', 'vitamin b9'],
    vitB12:     ['vitamin b12', 'b12', 'cobalamin'],
    choline:    ['choline'],
  };

  const csvRowToFood = (row, defaultCategory = 'other') => {
    const name = row.name || row['food'] || row['description'] || row['food name'];
    if (!name) return null;
    const per100 = {};
    for (const [key, aliases] of Object.entries(CSV_NUTRIENT_ALIASES)) {
      for (const alias of aliases) {
        if (row[alias] !== undefined && row[alias] !== '') {
          const v = parseFloat(String(row[alias]).replace(',', '.'));
          if (!isNaN(v)) { per100[key] = v; break; }
        }
      }
    }
    if (!Object.keys(per100).length) return null;
    return {
      id: slugify(name),
      name: name.trim(),
      category: row.category || defaultCategory,
      icon: { type: 'emoji', value: row.emoji || row.icon || '🍽️' },
      emoji: row.emoji || row.icon || '🍽️',
      descriptor: row.descriptor || null,
      servings: [{ name: 'serving', qty: 100, unit: 'g', type: 'default' }],
      per100,
      source: row.source || 'Imported',
    };
  };

  const handleImport = () => {
    try {
      const t = importText.trim();
      if (!t) throw new Error('No data to import');
      let imported = [];
      // Detectar formato
      if (t.startsWith('[') || t.startsWith('{')) {
        // JSON
        const parsed = JSON.parse(t);
        const arr = Array.isArray(parsed) ? parsed : [parsed];
        imported = arr.filter(f => f.id && f.name && f.per100);
        if (!imported.length) throw new Error('No valid foods found in JSON');
      } else {
        // CSV
        const rows = parseCSV(t);
        if (!rows.length) throw new Error('No rows found in CSV');
        imported = rows.map(r => csvRowToFood(r)).filter(Boolean);
        if (!imported.length) throw new Error('No valid foods found. CSV needs at least "name" and one nutrient column.');
      }
      setFoodsDb(prev => {
        const map = new Map(prev.map(f => [f.id, f]));
        imported.forEach(f => map.set(f.id, f));
        return Array.from(map.values());
      });
      setImporting(false); setImportText('');
      alert(`✓ ${imported.length} foods imported`);
    } catch (e) { alert('Error: ' + e.message); }
  };

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setImportText(e.target.result);
      setImporting(true);
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const resetToSeed = () => {
    if (confirm('Reset to original foods? Custom foods will be lost.')) {
      setFoodsDb(SEED_FOODS);
    }
  };

  if (editing) return <FoodEditor food={editing} existingIds={foodsDb.map(f => f.id)} onSave={handleSave} onCancel={() => setEditing(null)} onDelete={handleDelete}/>;

  if (importing) return (
    <div>
      <div style={{ fontSize: 12, color: C.textDim, marginBottom: 10 }}>
        Paste JSON or CSV. Existing IDs are updated. CSV needs at least a <code style={{ background: C.bgElev2, padding: '1px 4px', borderRadius: 3 }}>name</code> column and one nutrient column (e.g. <code style={{ background: C.bgElev2, padding: '1px 4px', borderRadius: 3 }}>kcal</code>, <code style={{ background: C.bgElev2, padding: '1px 4px', borderRadius: 3 }}>protein</code>).
      </div>
      <label style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        padding: 12, marginBottom: 10, borderRadius: 12,
        background: C.bgElev2, border: `1px dashed ${C.border}`,
        color: C.text, fontSize: 13, fontWeight: 600, cursor: 'pointer',
      }}>
        <Upload size={14}/> Choose file (.json, .csv)
        <input type="file" accept=".json,.csv,application/json,text/csv,text/plain"
          onChange={handleFile}
          style={{ display: 'none' }}/>
      </label>
      <div style={{ fontSize: 10, color: C.textMuted, textAlign: 'center', margin: '6px 0' }}>or paste directly:</div>
      <textarea value={importText} onChange={e => setImportText(e.target.value)} placeholder='[{"id":"...","name":"..."}] or "name,kcal,protein,..."'
        style={{ width: '100%', minHeight: 180, padding: 12, borderRadius: 12, background: C.bgElev2, border: `1px solid ${C.border}`, color: C.text, fontSize: 12, fontFamily: 'ui-monospace, monospace', outline: 'none', resize: 'vertical' }}/>
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <Btn variant="ghost" size="lg" onClick={() => { setImporting(false); setImportText(''); }} style={{ flex: 1 }}>Cancel</Btn>
        <Btn variant="primary" size="lg" onClick={handleImport} style={{ flex: 2 }}><Upload size={14}/> Import</Btn>
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap' }}>
        <Btn variant="primary" size="sm" onClick={() => setEditing({ id: '', name: '', per100: {}, servings: [] })}><Plus size={12}/> New</Btn>
        <Btn variant="ghost" size="sm" onClick={() => setImporting(true)}><Upload size={12}/> Import</Btn>
        <Btn variant="ghost" size="sm" onClick={exportDb}><Download size={12}/> Export</Btn>
        <Btn variant="ghost" size="sm" onClick={resetToSeed}><RotateCcw size={12}/> Reset</Btn>
      </div>
      <div style={{ position: 'relative', marginBottom: 8 }}>
        <Search size={16} style={{ position: 'absolute', left: 12, top: 11, color: C.textDim }}/>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder={`${foodsDb.length} foods · search…`}
          style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: 12, background: C.bgElev2, border: `1px solid ${C.border}`, color: C.text, fontSize: 13, outline: 'none', fontFamily: 'inherit' }}/>
      </div>
      <div style={{ display: 'flex', gap: 4, overflowX: 'auto', paddingBottom: 8, marginBottom: 4, scrollbarWidth: 'none' }}>
        {[{ id: 'all', label: 'All', emoji: '✨' }]
          .concat(Object.entries(CATEGORIES).map(([id, m]) => ({ id, label: m.label, emoji: m.emoji })))
          .map(c => (
            <button key={c.id} onClick={() => setFilter(c.id)}
              style={{ padding: '5px 10px', borderRadius: 100, border: 'none', background: filter === c.id ? C.accent : C.bgElev2, color: filter === c.id ? '#000' : C.textDim, fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap', cursor: 'pointer', fontFamily: 'inherit', flexShrink: 0 }}>
              {c.emoji} {c.label}
            </button>
          ))}
      </div>
      <div style={{ maxHeight: '55vh', overflowY: 'auto', margin: '0 -4px' }}>
        {filtered.map(f => (
          <button key={f.id} onClick={() => setEditing(f)}
            style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: 'transparent', border: 'none', borderBottom: `1px solid ${C.border}`, color: C.text, cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}>
            <FoodIcon food={f} size={22}/>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{f.name}</div>
              <div style={{ fontSize: 10, color: C.textDim, marginTop: 2 }}>
                {CATEGORIES[f.category]?.label} · {Math.round(f.per100.kcal)} kcal / 100g
              </div>
            </div>
            <Edit3 size={14} color={C.textDim}/>
          </button>
        ))}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 👤 PROFILE EDITOR — Mifflin-St Jeor + recomendaciones
// ═══════════════════════════════════════════════════════════════

const ProfileEditor = ({ profile, onSave, onClose, currentGoals, setGoals, onClearMeals, loggedDaysCount = 0 }) => {
  const [form, setForm] = useState(profile || {
    sex: 'male', age: 30, heightCm: 175, weightKg: 70,
    activity: 'moderate', goal: 'maintain',
  });
  const [confirmClear, setConfirmClear] = useState(false);

  const recommendedGoals = useMemo(() => calcGoalsFromProfile(form), [form]);
  const bmr = calcBMR(form.sex, form.weightKg, form.heightCm, form.age);
  const tdee = bmr ? Math.round(bmr * ACTIVITY_FACTORS[form.activity].factor) : null;

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const applyRecommended = () => {
    if (!recommendedGoals) return;
    setGoals(recommendedGoals);
    onSave(form);
    onClose();
  };

  return (
    <div>
      <div style={{ fontSize: 12, color: C.textDim, marginBottom: 16 }}>
        Your anthropometric data is used to estimate your caloric needs (Mifflin-St Jeor) and adjust micronutrient recommendations by sex, age, and weight.
      </div>

      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 11, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>Sex</div>
        <div style={{ display: 'flex', gap: 6 }}>
          {Object.entries(SEX_OPTIONS).map(([id, o]) => (
            <button key={id} onClick={() => set('sex', id)}
              style={{
                flex: 1, padding: 12, borderRadius: 12, border: 'none',
                background: form.sex === id ? C.accent : C.bgElev2,
                color: form.sex === id ? '#000' : C.text,
                fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
              }}>{o.label}</button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 14, padding: 14, background: C.bgElev2, borderRadius: 14 }}>
        <div style={{ fontSize: 11, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 10 }}>Physical data</div>
        {[
          { k: 'age', label: 'Age', unit: 'years', max: 120 },
          { k: 'heightCm', label: 'Height', unit: 'cm', max: 250 },
          { k: 'weightKg', label: 'Weight', unit: 'kg', max: 300, step: 0.1 },
        ].map(f => (
          <div key={f.k} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderTop: f.k !== 'age' ? `1px solid ${C.border}` : 'none' }}>
            <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 500 }}>{f.label}</div></div>
            <input type="number" value={form[f.k]} onChange={e => set(f.k, +e.target.value || 0)}
              step={f.step || 1} max={f.max} min="0"
              style={{ width: 90, padding: '8px 10px', borderRadius: 8, background: C.bg, border: `1px solid ${C.border}`, color: C.text, fontSize: 14, textAlign: 'right', outline: 'none', fontFamily: 'inherit', fontWeight: 600 }}/>
            <span style={{ fontSize: 11, color: C.textDim, minWidth: 30 }}>{f.unit}</span>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 11, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>Activity level</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {Object.entries(ACTIVITY_FACTORS).map(([id, o]) => (
            <button key={id} onClick={() => set('activity', id)}
              style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '10px 12px', borderRadius: 10, border: 'none',
                background: form.activity === id ? C.bgElev2 : 'transparent',
                color: C.text, fontSize: 13, cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit',
                borderLeft: form.activity === id ? `3px solid ${C.accent}` : '3px solid transparent',
              }}>
              <div>
                <div style={{ fontWeight: 600 }}>{o.label}</div>
                <div style={{ fontSize: 11, color: C.textDim, marginTop: 1 }}>{o.desc}</div>
              </div>
              <div style={{ fontSize: 12, color: C.textMuted, fontVariantNumeric: 'tabular-nums' }}>×{o.factor}</div>
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 11, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>Goal</div>
        <div style={{ display: 'flex', gap: 6 }}>
          {Object.entries(GOAL_ADJUSTMENTS).map(([id, o]) => (
            <button key={id} onClick={() => set('goal', id)}
              style={{
                flex: 1, padding: '12px 6px', borderRadius: 12, border: 'none',
                background: form.goal === id ? C.accent : C.bgElev2,
                color: form.goal === id ? '#000' : C.text,
                fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
              }}>
              <div>{o.label}</div>
              <div style={{ fontSize: 10, opacity: 0.7, marginTop: 2 }}>{o.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {tdee && (
        <div style={{
          background: `linear-gradient(135deg, ${C.bgElev2} 0%, ${C.bg} 100%)`,
          borderRadius: 16, padding: 16, marginBottom: 16,
          border: `1px solid ${C.accent}30`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
            <Calculator size={14} color={C.accent}/>
            <div style={{ fontSize: 11, color: C.accent, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>
              Calculated recommendations
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 10, color: C.textDim, textTransform: 'uppercase', letterSpacing: 0.5 }}>BMR</div>
              <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'Georgia, serif' }}>{Math.round(bmr)} <span style={{ fontSize: 11, color: C.textDim }}>kcal/day</span></div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: C.textDim, textTransform: 'uppercase', letterSpacing: 0.5 }}>Maintenance</div>
              <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'Georgia, serif' }}>{tdee} <span style={{ fontSize: 11, color: C.textDim }}>kcal/day</span></div>
            </div>
          </div>
          <div style={{ height: 1, background: C.border, margin: '12px 0' }}/>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
            {[
              { l: 'Goal', v: recommendedGoals.kcal, u: 'kcal', c: C.accent },
              { l: 'Protein', v: recommendedGoals.protein, u: 'g', c: C.protein },
              { l: 'Carbs', v: recommendedGoals.carbs, u: 'g', c: C.carbs },
              { l: 'Fat', v: recommendedGoals.fat, u: 'g', c: C.fat },
            ].map(m => (
              <div key={m.l} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 17, fontWeight: 700, color: m.c, fontFamily: 'Georgia, serif' }}>{m.v}</div>
                <div style={{ fontSize: 9, color: C.textDim, textTransform: 'uppercase' }}>{m.l}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: 8 }}>
        <Btn variant="ghost" size="lg" onClick={() => { onSave(form); onClose(); }} style={{ flex: 1 }}>
          Save profile
        </Btn>
        <Btn variant="primary" size="lg" onClick={applyRecommended} style={{ flex: 2 }} disabled={!recommendedGoals}>
          <Target size={14}/> Apply goals
        </Btn>
      </div>

      {onClearMeals && (
        <div style={{ marginTop: 20, paddingTop: 16, borderTop: `1px solid ${C.border}` }}>
          <div style={{ fontSize: 11, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>Data</div>
          {!confirmClear ? (
            <button onClick={() => setConfirmClear(true)}
              style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: `1px solid ${C.danger}40`, background: 'transparent', color: C.danger, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Trash2 size={14}/> Delete all meal data
            </button>
          ) : (
            <div style={{ background: `${C.danger}12`, border: `1px solid ${C.danger}40`, borderRadius: 12, padding: 14 }}>
              <div style={{ fontSize: 13, color: C.text, fontWeight: 700, marginBottom: 4 }}>
                Delete all logged meals?
              </div>
              <div style={{ fontSize: 12, color: C.textDim, marginBottom: 12, lineHeight: 1.5 }}>
                This permanently removes every food logged across {loggedDaysCount > 0 ? loggedDaysCount : 'all'} {loggedDaysCount === 1 ? 'day' : 'days'}. Your profile, goals, favorites, and food database are kept. This cannot be undone.
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => setConfirmClear(false)}
                  style={{ flex: 1, padding: 11, borderRadius: 10, border: `1px solid ${C.border}`, background: C.bgElev2, color: C.text, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                  Cancel
                </button>
                <button onClick={() => { onClearMeals(); setConfirmClear(false); onClose(); }}
                  style={{ flex: 1, padding: 11, borderRadius: 10, border: 'none', background: C.danger, color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                  <Trash2 size={14}/> Delete everything
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 📊 PANEL DE NUTRIENTES
// ═══════════════════════════════════════════════════════════════

const NutrientPanel = ({ title, nutrients, totals, breakdown, goals, compact }) => {
  const [expanded, setExpanded] = useState(null);

  return (
    <div style={{ background: C.bgElev, borderRadius: 20, padding: 18, marginBottom: 14, border: `1px solid ${C.border}` }}>
      <div style={{ fontSize: 11, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14 }}>{title}</div>
      {nutrients.map(n => {
        const meta = NUTRIENT_META[n];
        const goal = goals[n] || 1;
        const value = totals[n];
        const pct = Math.min(100, (value / goal) * 100);
        const isOpen = expanded === n;
        const sorted = breakdownBy(breakdown, n);
        const lowStatus = compact && pct < 50 && value > 0;
        const goodStatus = compact && pct >= 80;

        return (
          <div key={n} style={{ marginBottom: compact ? 10 : 14 }}>
            <button onClick={() => setExpanded(isOpen ? null : n)}
              style={{ width: '100%', background: 'transparent', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', color: C.text, fontFamily: 'inherit' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: compact ? 4 : 5 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: compact ? 12 : 13, fontWeight: 600 }}>{meta.label}</span>
                  {goodStatus && <div style={{ width: 5, height: 5, borderRadius: 5, background: C.accent2 }}/>}
                  {lowStatus && <div style={{ width: 5, height: 5, borderRadius: 5, background: C.danger }}/>}
                  {sorted.length > 0 && (isOpen ? <ChevronDown size={12} color={C.textDim}/> : <ChevronRight size={12} color={C.textDim}/>)}
                </div>
                <div style={{ fontSize: compact ? 11 : 12, color: C.textDim, fontVariantNumeric: 'tabular-nums' }}>
                  <span style={{ color: goodStatus ? C.accent2 : lowStatus ? C.danger : C.text, fontWeight: 700, fontSize: compact ? 12 : 14 }}>
                    {n === 'kcal' ? Math.round(value) : value.toFixed(value < 10 ? 2 : 1)}
                  </span>
                  {' / '}{goal} {meta.unit}
                  {compact && <span style={{ color: C.textMuted, marginLeft: 4 }}>({pct.toFixed(0)}%)</span>}
                </div>
              </div>
              <div style={{ height: compact ? 4 : 6, background: C.bgElev2, borderRadius: 3, overflow: 'hidden', display: 'flex' }}>
                {sorted.length > 0 ? sorted.map((b, i) => (
                  <div key={b.foodId} title={`${b.name}: ${b[n].toFixed(1)}`}
                    style={{ width: `${Math.min(100, (b[n] / goal) * 100)}%`, background: SEGMENT_COLORS[i % SEGMENT_COLORS.length], transition: 'width .5s cubic-bezier(.4,0,.2,1)' }}/>
                )) : (
                  <div style={{ width: `${pct}%`, background: C.border }}/>
                )}
              </div>
            </button>
            {isOpen && sorted.length > 0 && (
              <div style={{ marginTop: 10 }}>
                {sorted.map((b, i) => (
                  <div key={b.foodId} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', fontSize: 12 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 2, background: SEGMENT_COLORS[i % SEGMENT_COLORS.length], flexShrink: 0 }}/>
                    <FoodIcon food={b} size={14}/>
                    <span style={{ flex: 1, color: C.text }}>{b.name}</span>
                    <span style={{ color: C.textDim, fontVariantNumeric: 'tabular-nums' }}>
                      {n === 'kcal' ? Math.round(b[n]) : b[n].toFixed(b[n] < 10 ? 2 : 1)} {meta.unit}
                    </span>
                    <span style={{ color: C.textMuted, fontSize: 11, minWidth: 38, textAlign: 'right' }}>
                      {((b[n] / value) * 100).toFixed(0)}%
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 🎯 HERO
// ═══════════════════════════════════════════════════════════════

const Hero = ({ totals, goals }) => {
  const macroDist = [
    { name: 'P', value: totals.protein * 4, color: C.protein },
    { name: 'C', value: totals.carbs * 4, color: C.carbs },
    { name: 'G', value: totals.fat * 9, color: C.fat },
  ].filter(m => m.value > 0);
  const totalKcalFromMacros = macroDist.reduce((s, m) => s + m.value, 0) || 1;

  return (
    <div style={{
      background: `linear-gradient(135deg, ${C.bgElev} 0%, ${C.bgElev2} 100%)`,
      borderRadius: 24, padding: 20, marginBottom: 14, border: `1px solid ${C.border}`,
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: -40, right: -40, width: 200, height: 200,
        borderRadius: '50%', background: `radial-gradient(circle, ${C.accent}15 0%, transparent 70%)`,
        pointerEvents: 'none',
      }}/>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, position: 'relative' }}>
        <Ring value={totals.kcal} goal={goals.kcal} color={C.accent} size={110} stroke={9}>
          <div style={{ fontSize: 26, fontWeight: 800, color: C.text, lineHeight: 1, fontFamily: 'Georgia, serif' }}>{Math.round(totals.kcal)}</div>
          <div style={{ fontSize: 9, color: C.textDim, textTransform: 'uppercase', letterSpacing: 1, marginTop: 2 }}>of {goals.kcal}</div>
        </Ring>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: C.textMuted, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 4 }}>Today</div>
          <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1, fontFamily: 'Georgia, serif', letterSpacing: '-0.02em' }}>
            {Math.max(0, goals.kcal - Math.round(totals.kcal))}
            <span style={{ fontSize: 13, color: C.textDim, fontWeight: 400, marginLeft: 6, fontFamily: 'inherit' }}>kcal remaining</span>
          </div>
          <div style={{ marginTop: 12, display: 'flex', gap: 12 }}>
            {[
              { l: 'Protein', v: totals.protein, g: goals.protein, c: C.protein },
              { l: 'Carbs', v: totals.carbs, g: goals.carbs, c: C.carbs },
              { l: 'Fat', v: totals.fat, g: goals.fat, c: C.fat },
            ].map(m => (
              <div key={m.l}>
                <div style={{ fontSize: 10, color: C.textMuted, textTransform: 'uppercase', letterSpacing: 0.8 }}>{m.l}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: m.c, marginTop: 2, fontFamily: 'Georgia, serif' }}>
                  {m.v.toFixed(0)}<span style={{ fontSize: 10, color: C.textDim, fontWeight: 400, fontFamily: 'inherit' }}>/{m.g}g</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {macroDist.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: 10, color: C.textMuted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Calorie split</div>
          <div style={{ display: 'flex', height: 8, borderRadius: 4, overflow: 'hidden', background: C.bgElev2 }}>
            {macroDist.map(m => (
              <div key={m.name} style={{ width: `${(m.value / totalKcalFromMacros) * 100}%`, background: m.color, transition: 'width .5s' }}/>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 6, fontSize: 10 }}>
            {macroDist.map(m => (
              <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: m.color }}/>
                <span style={{ color: C.textDim }}>{((m.value / totalKcalFromMacros) * 100).toFixed(0)}% {m.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 🍽️ MEAL CARD
// ═══════════════════════════════════════════════════════════════

const MealCard = ({ meal, foodsDb, onAddFood, onEditEntry, onRemoveEntry, onRemoveMeal, onRenameMeal, onDuplicate, onSaveTemplate }) => {
  const [expanded, setExpanded] = useState(true);
  const [editingName, setEditingName] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { totals, breakdown } = useMemo(() => aggregateNutrients(meal.entries, foodsDb), [meal.entries, foodsDb]);

  return (
    <div style={{ background: C.bgElev, borderRadius: 18, padding: 16, marginBottom: 12, border: `1px solid ${C.border}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <button onClick={() => setExpanded(!expanded)} style={{ background: 'transparent', border: 'none', color: C.textDim, padding: 0, cursor: 'pointer' }}>
          {expanded ? <ChevronDown size={18}/> : <ChevronRight size={18}/>}
        </button>
        {editingName ? (
          <input value={meal.name} onChange={e => onRenameMeal(e.target.value)} onBlur={() => setEditingName(false)} onKeyDown={e => e.key === 'Enter' && setEditingName(false)} autoFocus
            style={{ flex: 1, background: 'transparent', border: 'none', borderBottom: `1px solid ${C.accent}`, color: C.text, fontSize: 16, fontWeight: 600, outline: 'none', fontFamily: 'inherit' }}/>
        ) : (
          <h3 onClick={() => setEditingName(true)} style={{ flex: 1, fontSize: 16, fontWeight: 700, margin: 0, cursor: 'pointer', letterSpacing: '-0.01em' }}>{meal.name}</h3>
        )}
        <div style={{ fontSize: 13, color: C.accent, fontWeight: 700, fontFamily: 'Georgia, serif' }}>{Math.round(totals.kcal)} kcal</div>
        <div style={{ position: 'relative' }}>
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'transparent', border: 'none', color: C.textDim, padding: 4, cursor: 'pointer' }}>
            <MoreVertical size={16}/>
          </button>
          {menuOpen && (
            <div style={{ position: 'absolute', right: 0, top: '100%', background: C.bgElev2, border: `1px solid ${C.border}`, borderRadius: 10, padding: 4, zIndex: 10, minWidth: 160 }} onMouseLeave={() => setMenuOpen(false)}>
              {[
                { icon: Copy, label: 'Duplicate', fn: () => { onDuplicate(); setMenuOpen(false); } },
                { icon: Star, label: 'Save as template', fn: () => { onSaveTemplate(); setMenuOpen(false); } },
                { icon: Trash2, label: 'Delete meal', fn: () => { onRemoveMeal(); setMenuOpen(false); }, danger: true },
              ].map((it, i) => (
                <button key={i} onClick={it.fn} style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', padding: '8px 10px', background: 'transparent', border: 'none', color: it.danger ? C.danger : C.text, fontSize: 13, cursor: 'pointer', textAlign: 'left', borderRadius: 6, fontFamily: 'inherit' }}>
                  <it.icon size={14}/> {it.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      {expanded && (
        <>
          {meal.entries.length === 0 ? (
            <div style={{ padding: '12px 0', color: C.textMuted, fontSize: 13, fontStyle: 'italic' }}>No foods yet</div>
          ) : (
            <div>
              {breakdown.map((b, i) => {
                const entry = meal.entries[i];
                return (
                  <div key={entry.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderTop: i > 0 ? `1px solid ${C.border}` : 'none' }}>
                    <FoodIcon food={b} size={22}/>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>{b.name}</div>
                      <div style={{ fontSize: 11, color: C.textDim, marginTop: 1 }}>
                        {entry.qty}{entry.unit === 'g' || entry.unit === 'ml' ? entry.unit : ' ' + entry.unit}
                        {' · '}{Math.round(b.kcal)} kcal · {b.protein.toFixed(1)}P / {b.carbs.toFixed(1)}C / {b.fat.toFixed(1)}G
                      </div>
                    </div>
                    <button onClick={() => onEditEntry(entry)} style={{ background: 'transparent', border: 'none', color: C.textDim, padding: 4, cursor: 'pointer' }}>
                      <Edit3 size={14}/>
                    </button>
                    <button onClick={() => onRemoveEntry(entry.id)} style={{ background: 'transparent', border: 'none', color: C.textDim, padding: 4, cursor: 'pointer' }}>
                      <X size={14}/>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
          <button onClick={onAddFood} style={{ width: '100%', padding: 10, marginTop: 8, background: 'transparent', border: `1px dashed ${C.border}`, borderRadius: 10, color: C.textDim, fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontFamily: 'inherit' }}>
            <Plus size={14}/> Add food
          </button>
        </>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 📅 DATE BAR + WEEKLY VIEW
// ═══════════════════════════════════════════════════════════════

const DateBar = ({ date, onChange }) => {
  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' });
  const shift = (delta) => { const d = new Date(date); d.setDate(d.getDate() + delta); onChange(d.toISOString().slice(0, 10)); };
  const isToday = date === todayISO();
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 4px', marginBottom: 8 }}>
      <button onClick={() => shift(-1)} style={{ background: C.bgElev, border: `1px solid ${C.border}`, borderRadius: 10, padding: '8px 10px', color: C.text, cursor: 'pointer' }}>
        <ChevronRight size={16} style={{ transform: 'rotate(180deg)' }}/>
      </button>
      <div style={{ textAlign: 'center' }}>
        {isToday && <div style={{ fontSize: 10, color: C.accent, textTransform: 'uppercase', letterSpacing: 1.5, fontWeight: 700 }}>Today</div>}
        <div style={{ fontSize: 15, fontWeight: 600, textTransform: 'capitalize', letterSpacing: '-0.01em' }}>{formatDate(date)}</div>
      </div>
      <button onClick={() => shift(1)} disabled={date >= todayISO()}
        style={{ background: C.bgElev, border: `1px solid ${C.border}`, borderRadius: 10, padding: '8px 10px', color: date >= todayISO() ? C.textMuted : C.text, cursor: date >= todayISO() ? 'default' : 'pointer', opacity: date >= todayISO() ? 0.4 : 1 }}>
        <ChevronRight size={16}/>
      </button>
    </div>
  );
};

const TrendsView = ({ history, goals, foodsDb }) => {
  const [range, setRange] = useState('7d');  // '7d' | '30d' | 'custom'
  const [customFrom, setCustomFrom] = useState(() => {
    const d = new Date(); d.setDate(d.getDate() - 14);
    return d.toISOString().slice(0, 10);
  });
  const [customTo, setCustomTo] = useState(() => new Date().toISOString().slice(0, 10));
  const [nutrient, setNutrient] = useState('kcal');
  const [nutrientPickerOpen, setNutrientPickerOpen] = useState(false);

  // Compute date range
  const { fromDate, toDate, numDays } = useMemo(() => {
    if (range === '7d') {
      const t = new Date();
      const f = new Date(); f.setDate(t.getDate() - 6);
      return { fromDate: f, toDate: t, numDays: 7 };
    }
    if (range === '30d') {
      const t = new Date();
      const f = new Date(); f.setDate(t.getDate() - 29);
      return { fromDate: f, toDate: t, numDays: 30 };
    }
    // custom
    const f = new Date(customFrom);
    const t = new Date(customTo);
    const n = Math.max(1, Math.round((t - f) / (24 * 3600 * 1000)) + 1);
    return { fromDate: f, toDate: t, numDays: n };
  }, [range, customFrom, customTo]);

  // Build days array with all nutrients per day
  const days = useMemo(() => {
    const out = [];
    for (let i = 0; i < numDays; i++) {
      const d = new Date(fromDate);
      d.setDate(fromDate.getDate() + i);
      const iso = d.toISOString().slice(0, 10);
      const meals = history[iso] || [];
      const entries = meals.flatMap(m => m.entries);
      const { totals } = aggregateNutrients(entries, foodsDb);
      out.push({ date: iso, dateObj: d, totals, hasEntries: entries.length > 0 });
    }
    return out;
  }, [fromDate, numDays, history, foodsDb]);

  // Días con al menos una entrada de comida — la media se calcula solo sobre estos
  const loggedDays = useMemo(() => days.filter(d => d.hasEntries).length, [days]);

  // All nutrients meta for picker — exclude amino keys to keep picker simple (added at bottom)
  const allNutrientKeys = useMemo(() => Object.keys(NUTRIENT_META), []);
  const primaryNutrientKeys = useMemo(() =>
    allNutrientKeys.filter(k => ['macro', 'fat', 'mineral', 'vitamin'].includes(NUTRIENT_META[k].group)),
    [allNutrientKeys]
  );

  const meta = NUTRIENT_META[nutrient];
  const goal = goals[nutrient] || 0;

  // Stats for selected nutrient — la media solo cuenta días con entradas
  const stats = useMemo(() => {
    if (!loggedDays) return null;
    const vals = days.map(d => d.totals[nutrient] || 0);
    const sum = vals.reduce((s, v) => s + v, 0);
    const avg = sum / loggedDays;
    const inRangeDays = goal > 0
      ? days.filter(d => d.hasEntries && (d.totals[nutrient] || 0) >= goal * 0.9 && (d.totals[nutrient] || 0) <= goal * 1.1).length
      : null;
    const overGoalDays = goal > 0 ? days.filter(d => d.hasEntries && (d.totals[nutrient] || 0) >= goal).length : null;
    return { sum, avg, validCount: loggedDays, inRangeDays, overGoalDays, max: Math.max(...vals) };
  }, [days, nutrient, goal, loggedDays]);

  // Chart dimensions
  const useLineChart = days.length > 45;
  const W = 320, H = 160, padTop = 8, padBottom = 28, padX = 4;
  const chartH = H - padTop - padBottom;
  const maxVal = stats ? Math.max(stats.max, goal * 1.1, 1) : 1;
  const barW = days.length ? (W - padX * 2) / days.length - (days.length <= 10 ? 4 : days.length <= 30 ? 2 : 1) : 0;

  // X-axis labels — adapt density to number of days
  const labelEvery = days.length <= 7 ? 1 : days.length <= 14 ? 2 : days.length <= 30 ? 5 : days.length <= 60 ? 10 : 15;

  const fmtNum = (v) => {
    if (v == null || v === 0) return '0';
    if (v >= 1000) return Math.round(v).toLocaleString();
    if (v >= 100) return v.toFixed(0);
    if (v >= 10) return v.toFixed(1);
    if (v >= 1) return v.toFixed(2);
    return v.toFixed(3);
  };

  const rangeChip = (id, label) => (
    <button key={id} onClick={() => setRange(id)}
      style={{
        flex: 1, padding: '8px 4px', borderRadius: 10, border: 'none',
        background: range === id ? C.accent : C.bgElev2,
        color: range === id ? '#000' : C.textDim,
        fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
      }}>{label}</button>
  );

  return (
    <>
      {/* Range selector */}
      <div style={{ background: C.bgElev, borderRadius: 20, padding: 14, marginBottom: 14, border: `1px solid ${C.border}` }}>
        <div style={{ display: 'flex', gap: 6, marginBottom: range === 'custom' ? 10 : 0 }}>
          {rangeChip('7d', '7 days')}
          {rangeChip('30d', '30 days')}
          {rangeChip('custom', 'Custom')}
        </div>
        {range === 'custom' && (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="date" value={customFrom} onChange={e => setCustomFrom(e.target.value)} max={customTo}
              style={{ flex: 1, padding: '8px 10px', borderRadius: 10, background: C.bgElev2, border: `1px solid ${C.border}`, color: C.text, fontSize: 12, fontFamily: 'inherit', colorScheme: 'dark' }}/>
            <span style={{ color: C.textDim, fontSize: 11 }}>→</span>
            <input type="date" value={customTo} onChange={e => setCustomTo(e.target.value)} min={customFrom} max={new Date().toISOString().slice(0, 10)}
              style={{ flex: 1, padding: '8px 10px', borderRadius: 10, background: C.bgElev2, border: `1px solid ${C.border}`, color: C.text, fontSize: 12, fontFamily: 'inherit', colorScheme: 'dark' }}/>
          </div>
        )}
      </div>

      {/* Chart card */}
      <div style={{ background: C.bgElev, borderRadius: 20, padding: 18, marginBottom: 14, border: `1px solid ${C.border}` }}>
        {/* Header: nutrient picker + avg */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14, gap: 8 }}>
          <button onClick={() => setNutrientPickerOpen(o => !o)}
            style={{ background: 'transparent', border: 'none', color: C.text, cursor: 'pointer', textAlign: 'left', padding: 0, fontFamily: 'inherit', flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 10, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 }}>
              Tracking {nutrientPickerOpen ? '▲' : '▼'}
            </div>
            <div style={{ fontSize: 17, fontWeight: 700, fontFamily: 'Georgia, serif' }}>
              {meta.label} <span style={{ color: C.textDim, fontSize: 12, fontWeight: 400 }}>({meta.unit})</span>
            </div>
          </button>
          {stats && (
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontSize: 10, color: C.textDim, textTransform: 'uppercase', letterSpacing: 1 }}>Avg/day</div>
              <div style={{ fontSize: 17, fontWeight: 700, color: C.accent, fontFamily: 'Georgia, serif' }}>{fmtNum(stats.avg)}</div>
            </div>
          )}
        </div>

        {/* Nutrient picker (collapsible) */}
        {nutrientPickerOpen && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 14, maxHeight: 140, overflowY: 'auto', padding: 8, background: C.bgElev2, borderRadius: 10 }}>
            {primaryNutrientKeys.map(k => (
              <button key={k} onClick={() => { setNutrient(k); setNutrientPickerOpen(false); }}
                style={{
                  padding: '4px 10px', borderRadius: 100, border: 'none',
                  background: nutrient === k ? C.accent : C.bgElev,
                  color: nutrient === k ? '#000' : C.textDim,
                  fontSize: 11, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
                }}>{NUTRIENT_META[k].label}</button>
            ))}
          </div>
        )}

        {/* Chart */}
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 160, display: 'block' }}>
          {/* Goal line */}
          {goal > 0 && (
            <>
              <line
                x1={padX} y1={padTop + chartH - (goal / maxVal) * chartH}
                x2={W - padX} y2={padTop + chartH - (goal / maxVal) * chartH}
                stroke={C.accent} strokeWidth="1" strokeDasharray="3,3" opacity="0.6"
              />
              <text x={W - padX} y={padTop + chartH - (goal / maxVal) * chartH - 3}
                fill={C.accent} fontSize="9" textAnchor="end" opacity="0.8">goal {fmtNum(goal)}</text>
            </>
          )}
          {!useLineChart && days.map((d, i) => {
            const x = padX + i * ((W - padX * 2) / days.length) + (days.length <= 10 ? 2 : 1);
            const v = d.totals[nutrient] || 0;
            const h = v > 0 ? (v / maxVal) * chartH : 0;
            const y = padTop + chartH - h;
            const inRange = goal > 0 && v >= goal * 0.9 && v <= goal * 1.1;
            const overGoal = goal > 0 && v > goal * 1.1;
            const fill = v === 0 ? C.border : inRange ? C.accent : overGoal ? C.fat : C.protein;
            return (
              <g key={i}>
                {h > 0 && (
                  <rect x={x} y={y} width={Math.max(barW, 1)} height={h} fill={fill} rx={days.length <= 30 ? 2 : 1}>
                    <title>{d.dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}: {fmtNum(v)} {meta.unit}</title>
                  </rect>
                )}
                {i % labelEvery === 0 && (
                  <text
                    x={x + barW / 2} y={H - 12}
                    fill={C.textDim} fontSize="8" textAnchor="middle"
                  >{d.dateObj.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' })}</text>
                )}
              </g>
            );
          })}
          {/* Line chart for very wide ranges */}
          {useLineChart && (() => {
            const pts = days.map((d, i) => {
              const x = padX + (i / Math.max(days.length - 1, 1)) * (W - padX * 2);
              const v = d.totals[nutrient] || 0;
              const y = padTop + chartH - (v / maxVal) * chartH;
              return `${x},${y}`;
            }).join(' ');
            return (
              <>
                <polyline points={pts} fill="none" stroke={C.accent} strokeWidth="1.5" strokeLinejoin="round"/>
                {days.map((d, i) => i % labelEvery === 0 && (
                  <text key={`x${i}`}
                    x={padX + (i / Math.max(days.length - 1, 1)) * (W - padX * 2)} y={H - 12}
                    fill={C.textDim} fontSize="8" textAnchor="middle"
                  >{d.dateObj.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' })}</text>
                ))}
              </>
            );
          })()}
        </svg>

        {/* Quick stats below chart */}
        {stats && (
          <div style={{ display: 'flex', gap: 8, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 9, color: C.textDim, textTransform: 'uppercase', letterSpacing: 0.8 }}>Total</div>
              <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>{fmtNum(stats.sum)} <span style={{ color: C.textDim, fontWeight: 400, fontSize: 10 }}>{meta.unit}</span></div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 9, color: C.textDim, textTransform: 'uppercase', letterSpacing: 0.8 }}>Days logged</div>
              <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>{stats.validCount}<span style={{ color: C.textDim, fontWeight: 400, fontSize: 10 }}>/{numDays}</span></div>
            </div>
            {goal > 0 && stats.inRangeDays !== null && (
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 9, color: C.textDim, textTransform: 'uppercase', letterSpacing: 0.8 }}>In ±10% range</div>
                <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2, color: C.accent }}>{stats.inRangeDays}<span style={{ color: C.textDim, fontWeight: 400, fontSize: 10 }}>/{loggedDays}</span></div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Summary table — all nutrients */}
      <div style={{ background: C.bgElev, borderRadius: 20, padding: 18, marginBottom: 14, border: `1px solid ${C.border}` }}>
        <div style={{ fontSize: 11, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12 }}>All nutrients summary</div>
        {[
          { id: 'macro',   label: 'Macros' },
          { id: 'fat',     label: 'Fat details' },
          { id: 'mineral', label: 'Minerals' },
          { id: 'vitamin', label: 'Vitamins' },
        ].map(group => {
          const keys = allNutrientKeys.filter(k => NUTRIENT_META[k].group === group.id);
          return (
            <div key={group.id} style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 9, color: C.textDim, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>{group.label}</div>
              {keys.map(k => {
                const m = NUTRIENT_META[k];
                const sum = days.reduce((s, d) => s + (d.totals[k] || 0), 0);
                const avg = loggedDays > 0 ? sum / loggedDays : 0;
                const g = goals[k] || 0;
                const pct = g > 0 ? Math.round(avg / g * 100) : null;
                const isCurrent = k === nutrient;
                return (
                  <button key={k} onClick={() => setNutrient(k)}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '7px 6px', background: isCurrent ? C.bgElev2 : 'transparent',
                      border: 'none', borderRadius: 6,
                      color: C.text, cursor: 'pointer', fontFamily: 'inherit',
                    }}>
                    <div style={{ fontSize: 12, color: isCurrent ? C.accent : C.text, fontWeight: isCurrent ? 600 : 400 }}>{m.label}</div>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'baseline' }}>
                      <div style={{ fontSize: 12, fontWeight: 600 }}>{fmtNum(avg)}<span style={{ color: C.textDim, fontSize: 10, fontWeight: 400 }}> {m.unit}/day</span></div>
                      {pct !== null && (
                        <div style={{ fontSize: 10, color: pct >= 90 && pct <= 110 ? C.accent : pct < 50 ? C.fat : C.textDim, minWidth: 38, textAlign: 'right' }}>
                          {pct}%
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>
    </>
  );
};

// ═══════════════════════════════════════════════════════════════
// 🏠 APP
// ═══════════════════════════════════════════════════════════════

export default function NutriApp() {
  const [date, setDate] = useState(todayISO());
  const [history, setHistory] = useState({});
  const [goals, setGoals] = useState(DEFAULT_GOALS);
  const [favorites, setFavorites] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [foodsDb, setFoodsDb] = useState(SEED_FOODS);
  const [profile, setProfile] = useState(null);
  const [tab, setTab] = useState('today');
  const [loaded, setLoaded] = useState(false);

  const [searchModal, setSearchModal] = useState(null);
  const [qtyModal, setQtyModal] = useState(null);
  const [goalsModal, setGoalsModal] = useState(false);
  const [dbModal, setDbModal] = useState(false);
  const [createFoodModal, setCreateFoodModal] = useState(null);
  const [profileModal, setProfileModal] = useState(false);

  useEffect(() => {
    (async () => {
      const h = await STORAGE.get('history', {});
      const g = await STORAGE.get('goals', DEFAULT_GOALS);
      const f = await STORAGE.get('favorites', []);
      const t = await STORAGE.get('templates', []);
      const db = await STORAGE.get('foods', null);
      const p = await STORAGE.get('profile', null);
      // Migración de IDs antiguos (legacy Spanish → English)
      const migratedHistory = migrateHistory(h);
      const migratedTemplates = migrateTemplates(t);
      const migratedFavorites = migrateFavorites(f);
      const migratedDb = db ? db.map(food => ({ ...food, id: migrateEntryId(food.id) })) : null;
      setHistory(migratedHistory); setGoals(g); setFavorites(migratedFavorites); setTemplates(migratedTemplates);
      setFoodsDb(migratedDb || SEED_FOODS);
      setProfile(p);
      setLoaded(true);
    })();
  }, []);

  useEffect(() => { if (loaded) STORAGE.set('history', history); }, [history, loaded]);
  useEffect(() => { if (loaded) STORAGE.set('goals', goals); }, [goals, loaded]);
  useEffect(() => { if (loaded) STORAGE.set('favorites', favorites); }, [favorites, loaded]);
  useEffect(() => { if (loaded) STORAGE.set('templates', templates); }, [templates, loaded]);
  useEffect(() => { if (loaded) STORAGE.set('foods', foodsDb); }, [foodsDb, loaded]);
  useEffect(() => { if (loaded && profile) STORAGE.set('profile', profile); }, [profile, loaded]);

  const meals = history[date] || [];
  const allEntries = useMemo(() => meals.flatMap(m => m.entries), [meals]);
  const { totals, breakdown } = useMemo(() => aggregateNutrients(allEntries, foodsDb), [allEntries, foodsDb]);

  const recentFoodIds = useMemo(() => {
    const seen = new Set(); const result = [];
    Object.values(history).flat().forEach(m => m.entries.forEach(e => {
      if (!seen.has(e.foodId)) { seen.add(e.foodId); result.unshift(e.foodId); }
    }));
    return result.slice(0, 15);
  }, [history]);

  const updateMeals = (fn) => setHistory(h => ({ ...h, [date]: fn(h[date] || []) }));

  const addMeal = () => {
    const defaultNames = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Supper', 'Snack'];
    const next = defaultNames[meals.length] || `Meal ${meals.length + 1}`;
    const newMeal = { id: uid(), name: next, entries: [] };
    updateMeals(m => [...m, newMeal]);
    setSearchModal({ mealId: newMeal.id });
  };

  const renameMeal = (mealId, name) => updateMeals(m => m.map(x => x.id === mealId ? { ...x, name } : x));
  const removeMeal = (mealId) => updateMeals(m => m.filter(x => x.id !== mealId));
  const duplicateMeal = (mealId) => {
    const meal = meals.find(m => m.id === mealId); if (!meal) return;
    updateMeals(m => [...m, { ...meal, id: uid(), name: meal.name + ' (copy)', entries: meal.entries.map(e => ({ ...e, id: uid() })) }]);
  };
  const saveAsTemplate = (mealId) => {
    const meal = meals.find(m => m.id === mealId); if (!meal || !meal.entries.length) return;
    setTemplates(t => [...t, { id: uid(), name: meal.name, entries: meal.entries.map(e => ({ ...e, id: uid() })) }]);
  };
  const applyTemplate = (template) => {
    updateMeals(m => [...m, { id: uid(), name: template.name, entries: template.entries.map(e => ({ ...e, id: uid() })) }]);
  };
  const handleFoodPicked = (food) => { setQtyModal({ mealId: searchModal.mealId, food }); setSearchModal(null); };
  const handleQtyConfirm = ({ qty, unit }) => {
    const { mealId, food, editEntry } = qtyModal;
    if (editEntry) {
      updateMeals(m => m.map(x => x.id === mealId ? { ...x, entries: x.entries.map(e => e.id === editEntry.id ? { ...e, qty, unit } : e) } : x));
    } else {
      updateMeals(m => m.map(x => x.id === mealId ? { ...x, entries: [...x.entries, { id: uid(), foodId: food.id, qty, unit }] } : x));
    }
    setQtyModal(null);
  };
  const removeEntry = (mealId, entryId) => updateMeals(m => m.map(x => x.id === mealId ? { ...x, entries: x.entries.filter(e => e.id !== entryId) } : x));
  const editEntry = (mealId, entry) => {
    const food = foodsDb.find(f => f.id === entry.foodId);
    if (food) setQtyModal({ mealId, food, editEntry: entry });
  };

  if (!loaded) return <div style={{ background: C.bg, color: C.text, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ color: C.textDim }}>Loading…</div></div>;

  const macroKeys = ['kcal', 'protein', 'carbs', 'fat', 'fiber', 'sugars'];
  const fatKeys = ['satFat', 'mufa', 'pufa', 'omega3', 'omega6'];
  const aminoKeys = ['his', 'ile', 'leu', 'lys', 'met', 'phe', 'thr', 'trp', 'val'];
  const mineralKeys = ['sodium', 'potassium', 'calcium', 'iron', 'magnesium', 'zinc', 'phosphorus', 'selenium', 'iodine'];
  const vitaminKeys = ['vitA', 'vitC', 'vitD', 'vitE', 'vitK', 'vitB1', 'vitB2', 'vitB3', 'vitB6', 'folate', 'vitB12', 'choline'];

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Inter", system-ui, sans-serif', WebkitFontSmoothing: 'antialiased' }}>
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { transform: translateY(100%) } to { transform: translateY(0) } }
        * { box-sizing: border-box }
        ::-webkit-scrollbar { width: 0; height: 0; }
        input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
        input[type=number] { -moz-appearance: textfield; }
      `}</style>

      <header style={{ position: 'sticky', top: 0, zIndex: 20, background: `${C.bg}f0`, backdropFilter: 'blur(12px)', borderBottom: `1px solid ${C.border}`, padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 30, height: 30, borderRadius: 10, background: `linear-gradient(135deg, ${C.accent}, ${C.accent2})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Leaf size={16} color="#000"/>
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, fontFamily: 'Georgia, serif', letterSpacing: '-0.02em', lineHeight: 1 }}>Nutri</div>
            <div style={{ fontSize: 9, color: C.textMuted, textTransform: 'uppercase', letterSpacing: 1.5, marginTop: 2 }}>Tracker</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <Btn variant="ghost" size="sm" onClick={() => setProfileModal(true)} style={profile ? { borderColor: C.accent + '40' } : {}}>
            <User size={13}/>
          </Btn>
          <Btn variant="ghost" size="sm" onClick={() => setDbModal(true)}>
            <Database size={13}/> {foodsDb.length}
          </Btn>
          <Btn variant="ghost" size="sm" onClick={() => setGoalsModal(true)}>
            <Target size={13}/>
          </Btn>
        </div>
      </header>

      <main style={{ maxWidth: 600, margin: '0 auto', padding: '12px 16px 120px' }}>
        <div style={{ display: 'flex', gap: 4, padding: 4, background: C.bgElev, borderRadius: 12, marginBottom: 14, border: `1px solid ${C.border}` }}>
          {[
            { id: 'today', label: 'Today', icon: Flame },
            { id: 'trends', label: 'Trends', icon: TrendingUp },
            { id: 'templates', label: 'Meals', icon: Star },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ flex: 1, padding: '8px 10px', borderRadius: 9, border: 'none', background: tab === t.id ? C.bgElev2 : 'transparent', color: tab === t.id ? C.text : C.textDim, fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, fontFamily: 'inherit' }}>
              <t.icon size={13}/> {t.label}
            </button>
          ))}
        </div>

        {tab === 'today' && (
          <>
            <DateBar date={date} onChange={setDate}/>
            <Hero totals={totals} goals={goals}/>

            {!profile && (
              <button onClick={() => setProfileModal(true)} style={{
                width: '100%', padding: '14px 16px', marginBottom: 14, borderRadius: 14,
                background: `linear-gradient(135deg, ${C.accent}15 0%, ${C.accent2}15 100%)`,
                border: `1px solid ${C.accent}40`, color: C.text, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left',
                fontFamily: 'inherit',
              }}>
                <Activity size={20} color={C.accent}/>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>Personalize your goals</div>
                  <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>Calculate your needs from weight, age, and height</div>
                </div>
                <ChevronRight size={16} color={C.textDim}/>
              </button>
            )}

            <NutrientPanel title="Macronutrients" nutrients={macroKeys} totals={totals} breakdown={breakdown} goals={goals}/>

            <div style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10, padding: '0 4px' }}>
                <div style={{ fontSize: 11, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>Meals today</div>
                <div style={{ fontSize: 11, color: C.textDim }}>{meals.length} {meals.length === 1 ? 'meal' : 'meals'}</div>
              </div>
              {meals.map(meal => (
                <MealCard key={meal.id} meal={meal} foodsDb={foodsDb}
                  onAddFood={() => setSearchModal({ mealId: meal.id })}
                  onEditEntry={(entry) => editEntry(meal.id, entry)}
                  onRemoveEntry={(id) => removeEntry(meal.id, id)}
                  onRemoveMeal={() => removeMeal(meal.id)}
                  onRenameMeal={(n) => renameMeal(meal.id, n)}
                  onDuplicate={() => duplicateMeal(meal.id)}
                  onSaveTemplate={() => saveAsTemplate(meal.id)}
                />
              ))}
              {meals.length === 0 && (
                <div style={{ padding: 32, textAlign: 'center', color: C.textMuted, fontSize: 14, background: C.bgElev, borderRadius: 18, border: `1px dashed ${C.border}` }}>
                  Start by adding your first meal of the day
                </div>
              )}
            </div>

            <NutrientPanel title="Fat details" nutrients={fatKeys} totals={totals} breakdown={breakdown} goals={goals} compact/>
            <NutrientPanel title="Protein details" nutrients={aminoKeys} totals={totals} breakdown={breakdown} goals={goals} compact/>
            <NutrientPanel title="Minerals" nutrients={mineralKeys} totals={totals} breakdown={breakdown} goals={goals} compact/>
            <NutrientPanel title="Vitamins" nutrients={vitaminKeys} totals={totals} breakdown={breakdown} goals={goals} compact/>
          </>
        )}

        {tab === 'trends' && (
          <>
            <TrendsView history={history} goals={goals} foodsDb={foodsDb}/>
            <div style={{ background: C.bgElev, borderRadius: 20, padding: 18, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 11, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12 }}>History</div>
              {Object.keys(history).sort().reverse().slice(0, 30).map(d => {
                const ms = history[d] || []; const entries = ms.flatMap(m => m.entries);
                if (!entries.length) return null;
                const { totals } = aggregateNutrients(entries, foodsDb);
                return (
                  <button key={d} onClick={() => { setDate(d); setTab('today'); }}
                    style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', background: 'transparent', border: 'none', borderBottom: `1px solid ${C.border}`, color: C.text, cursor: 'pointer', fontFamily: 'inherit' }}>
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontSize: 13, fontWeight: 600, textTransform: 'capitalize' }}>{new Date(d).toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'short' })}</div>
                      <div style={{ fontSize: 10, color: C.textDim, marginTop: 2 }}>{ms.length} meals · {entries.length} foods</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: C.accent, fontFamily: 'Georgia, serif' }}>{Math.round(totals.kcal)} kcal</div>
                      <div style={{ fontSize: 10, color: C.textDim }}>{totals.protein.toFixed(0)}P · {totals.carbs.toFixed(0)}C · {totals.fat.toFixed(0)}G</div>
                    </div>
                  </button>
                );
              })}
              {Object.keys(history).length === 0 && <div style={{ padding: 24, textAlign: 'center', color: C.textMuted, fontSize: 13 }}>No history yet</div>}
            </div>
          </>
        )}

        {tab === 'templates' && (
          <div style={{ background: C.bgElev, borderRadius: 20, padding: 18, marginBottom: 14, border: `1px solid ${C.border}` }}>
            <div style={{ fontSize: 11, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12 }}>Saved meals</div>
            {templates.length === 0 ? (
              <div style={{ padding: 24, textAlign: 'center', color: C.textMuted, fontSize: 13 }}>
                <Star size={32} style={{ marginBottom: 12, opacity: 0.4 }}/>
                <div>No saved meals yet.</div>
                <div style={{ fontSize: 11, marginTop: 6 }}>Save frequent meals from the ⋮ menu of each meal.</div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {templates.map(t => {
                  const { totals } = aggregateNutrients(t.entries, foodsDb);
                  return (
                    <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 10, background: C.bgElev2, borderRadius: 12 }}>
                      <Star size={16} fill={C.accent} color={C.accent}/>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{t.name}</div>
                        <div style={{ fontSize: 10, color: C.textDim }}>{t.entries.length} foods · {Math.round(totals.kcal)} kcal</div>
                      </div>
                      <Btn variant="primary" size="sm" onClick={() => { applyTemplate(t); setTab('today'); }}>Use</Btn>
                      <button onClick={() => setTemplates(ts => ts.filter(x => x.id !== t.id))} style={{ background: 'transparent', border: 'none', color: C.textDim, padding: 4, cursor: 'pointer' }}>
                        <Trash2 size={14}/>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      <button onClick={addMeal} style={{ position: 'fixed', bottom: 24, right: 24, width: 60, height: 60, borderRadius: '50%', background: C.accent, color: '#000', border: 'none', cursor: 'pointer', boxShadow: `0 8px 32px ${C.accent}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 30 }}>
        <Plus size={26} strokeWidth={2.5}/>
      </button>

      <Modal open={!!searchModal} onClose={() => setSearchModal(null)} title="Add food" fullHeight>
        <FoodSearch foodsDb={foodsDb} onPick={handleFoodPicked} favorites={favorites} recent={recentFoodIds}
          templates={templates} foodsDbForTemplate={foodsDb}
          onPickTemplate={(template) => {
            updateMeals(m => m.map(x => x.id === searchModal.mealId
              ? { ...x, entries: [...x.entries, ...template.entries.map(e => ({ ...e, id: uid() }))] }
              : x));
            setSearchModal(null);
          }}
          onCreateNew={(name) => { setSearchModal(null); setCreateFoodModal({ name, mealId: searchModal.mealId }); }}/>
      </Modal>

      <Modal open={!!qtyModal} onClose={() => setQtyModal(null)} title={qtyModal?.editEntry ? 'Edit amount' : 'Set amount'}>
        {qtyModal && <QtyInput food={qtyModal.food} initial={qtyModal.editEntry} onConfirm={handleQtyConfirm} onCancel={() => setQtyModal(null)}/>}
      </Modal>

      <Modal open={!!createFoodModal} onClose={() => setCreateFoodModal(null)} title="Create new food" fullHeight>
        {createFoodModal && (
          <FoodEditor food={{ name: createFoodModal.name }} existingIds={foodsDb.map(f => f.id)}
            onSave={(food) => { setFoodsDb(prev => [...prev, food]); setCreateFoodModal(null); setQtyModal({ mealId: createFoodModal.mealId, food }); }}
            onCancel={() => setCreateFoodModal(null)} onDelete={() => setCreateFoodModal(null)}/>
        )}
      </Modal>

      <Modal open={dbModal} onClose={() => setDbModal(false)} title="Food database" fullHeight>
        <FoodManager foodsDb={foodsDb} setFoodsDb={setFoodsDb}/>
      </Modal>

      <Modal open={profileModal} onClose={() => setProfileModal(false)} title="My profile" fullHeight>
        <ProfileEditor profile={profile} onSave={setProfile} onClose={() => setProfileModal(false)} currentGoals={goals} setGoals={setGoals}
          onClearMeals={() => setHistory({})}
          loggedDaysCount={Object.keys(history).filter(d => (history[d] || []).some(m => (m.entries || []).length > 0)).length}/>
      </Modal>

      <Modal open={goalsModal} onClose={() => setGoalsModal(false)} title="Daily goals" fullHeight>
        <div style={{ fontSize: 11, color: C.textDim, marginBottom: 12 }}>
          {profile ? 'Calculated from your profile. Edit individually.' : 'Recommended values (RDA) for a healthy adult. Create your profile to personalize.'}
        </div>
        {profile && (
          <Btn variant="ghost" size="md" onClick={() => { setGoalsModal(false); setProfileModal(true); }} style={{ width: '100%', marginBottom: 14 }}>
            <Calculator size={14}/> Recalculate from profile
          </Btn>
        )}
        {[
          { id: 'macro', label: 'Macronutrients', keys: macroKeys },
          { id: 'amino', label: 'Essential amino acids', keys: aminoKeys },
          { id: 'mineral', label: 'Minerals', keys: mineralKeys },
          { id: 'vitamin', label: 'Vitamins', keys: vitaminKeys },
        ].map(g => (
          <div key={g.id} style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 10, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>{g.label}</div>
            {g.keys.map(n => (
              <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0', borderBottom: `1px solid ${C.border}` }}>
                <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 500 }}>{NUTRIENT_META[n].label}</div></div>
                <input type="number" value={goals[n] ?? 0} onChange={e => setGoals(go => ({ ...go, [n]: +e.target.value || 0 }))}
                  style={{ width: 90, padding: '8px 10px', borderRadius: 8, background: C.bgElev2, border: `1px solid ${C.border}`, color: C.text, fontSize: 13, textAlign: 'right', outline: 'none', fontFamily: 'inherit' }}/>
                <span style={{ fontSize: 11, color: C.textDim, minWidth: 30 }}>{NUTRIENT_META[n].unit}</span>
              </div>
            ))}
          </div>
        ))}
        <Btn variant="primary" size="lg" onClick={() => setGoalsModal(false)} style={{ width: '100%', marginTop: 8 }}>Save</Btn>
      </Modal>
    </div>
  );
}
